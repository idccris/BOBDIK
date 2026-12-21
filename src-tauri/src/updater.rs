//! Fetch an official GitHub release and apply its installer over this install.
use futures_util::StreamExt;
use sha2::{Digest, Sha256};
use std::io::Write;
use tauri::{AppHandle, Emitter};

#[cfg(windows)]
pub async fn install(app: &AppHandle) -> Result<(), String> {
    use std::os::windows::process::CommandExt;
    const MAX_SIZE: u64 = 256 * 1024 * 1024;
    let exe = std::env::current_exe().map_err(|e| e.to_string())?;
    let dir = exe.parent().ok_or("Pasta do aplicativo não encontrada")?;
    if !dir.join("Iniciar BOBDIK.vbs").is_file() || !exe.file_name().is_some_and(|s| s.to_string_lossy().eq_ignore_ascii_case("BOBDIK.exe")) {
        return Err("A atualização automática só funciona no BOBDIK instalado pelo instalador.".into());
    }
    let client = reqwest::Client::builder().user_agent("BOBDIK-updater")
        .connect_timeout(std::time::Duration::from_secs(30))
        .read_timeout(std::time::Duration::from_secs(60)).build().map_err(|e| e.to_string())?;
    let release: serde_json::Value = client.get("https://api.github.com/repos/idccris/BOBDIK/releases/latest")
        .header("Accept", "application/vnd.github+json").send().await.map_err(|e| e.to_string())?
        .error_for_status().map_err(|e| e.to_string())?.json().await.map_err(|e| e.to_string())?;
    let tag = release["tag_name"].as_str().ok_or("Versão não informada pelo GitHub")?;
    if super::meta::compare_versions(env!("CARGO_PKG_VERSION"), tag) != std::cmp::Ordering::Less {
        return Err("Não há atualização mais recente disponível.".into());
    }
    let version = tag.strip_prefix('v').ok_or("Versão inválida")?;
    if version.is_empty() || !version.bytes().all(|b| b.is_ascii_digit() || b == b'.') {
        return Err("Versão inválida.".into());
    }
    let name = format!("BOBDIK-Instalador-V{version}.exe");
    let asset = release["assets"].as_array().and_then(|a| a.iter().find(|a| a["name"] == name))
        .ok_or("O instalador desta versão não está disponível.")?;
    let url = asset["browser_download_url"].as_str().ok_or("Endereço do instalador ausente")?;
    let expected_url = format!("https://github.com/idccris/BOBDIK/releases/download/{tag}/{name}");
    if url != expected_url { return Err("Endereço inesperado para o instalador.".into()); }
    let expected_hash = asset["digest"].as_str().and_then(|s| s.strip_prefix("sha256:"))
        .filter(|s| s.len() == 64 && s.bytes().all(|b| b.is_ascii_hexdigit()))
        .ok_or("O GitHub não forneceu a verificação do instalador.")?;
    let size = asset["size"].as_u64().filter(|&n| n > 0 && n <= MAX_SIZE).ok_or("Tamanho inválido do instalador")?;
    let mut random = [0u8; 16];
    getrandom::fill(&mut random).map_err(|e| e.to_string())?;
    let suffix: String = random.iter().map(|b| format!("{b:02x}")).collect();
    let tmp = std::env::temp_dir().join(format!("bobdik-update-{suffix}"));
    std::fs::create_dir(&tmp).map_err(|e| e.to_string())?;
    let installer = tmp.join(&name);
    let mut file = std::fs::OpenOptions::new().write(true).create_new(true).open(&installer).map_err(|e| e.to_string())?;
    let mut stream = client.get(url).send().await.map_err(|e| e.to_string())?.error_for_status().map_err(|e| e.to_string())?.bytes_stream();
    let (mut received, mut hash) = (0u64, Sha256::new());
    while let Some(chunk) = stream.next().await {
        let chunk = chunk.map_err(|e| e.to_string())?;
        received += chunk.len() as u64;
        if received > size { return Err("O instalador excedeu o tamanho esperado.".into()); }
        file.write_all(&chunk).map_err(|e| e.to_string())?;
        hash.update(&chunk);
        let _ = app.emit("bobdik:update-progress", serde_json::json!({"received": received, "total": size}));
    }
    file.flush().map_err(|e| e.to_string())?;
    drop(file);
    let actual = format!("{:x}", hash.finalize());
    if received != size || !actual.eq_ignore_ascii_case(expected_hash) {
        return Err("A verificação do instalador falhou; a atualização foi cancelada.".into());
    }
    // A helper waits for this process to exit before the installer replaces it.
    let helper = tmp.join("atualizar.vbs");
    std::fs::write(&helper, include_str!("../../installer/atualizar.vbs")).map_err(|e| e.to_string())?;
    std::process::Command::new("wscript.exe").arg(&helper).arg(std::process::id().to_string())
        .arg(&installer).arg(dir).creation_flags(0x08000000).spawn().map_err(|e| e.to_string())?;
    app.exit(0);
    Ok(())
}

#[cfg(not(windows))]
pub async fn install(_app: &AppHandle) -> Result<(), String> {
    Err("Atualização automática disponível apenas no Windows.".into())
}
