# Instalador do BOBDIK

O instalador e para Windows 10 ou 11 de 64 bits. Ele copia o BOBDIK, o modelo Vosk PT-BR, as bibliotecas de voz e suas licencas para uma pasta do usuario, cria atalhos e uma opcao de desinstalacao. As configuracoes e credenciais existentes do ChatterLayer nao sao apagadas. Quando o WebView2 nao esta presente, o instalador executa o instalador oficial da Microsoft, que precisa de conexao para baixar o componente.

## Montagem

1. Compile o aplicativo conforme o README principal.
2. Crie `installer/payload`, com `BOBDIK.exe`, `Iniciar BOBDIK.vbs`, `LICENSE-ChatterLayer.txt`, `LICENSE-Vosk-Modelo.txt`, `MicrosoftEdgeWebview2Setup.exe` e as pastas `vosk`, `onnxruntime` e `modelos/vosk-model-small-pt-0.3`. O arquivo VBS esta nesta pasta e o modelo e obtido no site do Vosk. `BOBDIK.exe` deve ser o binario atualizado com a janela de legendas transparente.
3. Obtenha o instalador oficial do WebView2 da Microsoft e confirme sua assinatura antes de inclui-lo.
4. Em `installer`, execute `node gerar-desinstalador.cjs` e `makensis bobdik.nsi` com NSIS 3.11. O instalador e gravado na raiz do repositorio.

Para um ensaio isolado sem alterar o registro ou criar atalhos, compile com `makensis /DTESTE bobdik.nsi` e execute o arquivo resultante com `/S /D=caminho-absoluto`. A variante de teste nao valida a instalacao do WebView2 nem cria um desinstalador. A variante final nao e assinada digitalmente.
