# BOBDIK V1

O BOBDIK é uma reestruturação do [ChatterLayer](https://github.com/ruptz/ChatterLayer), de ruptz e colaboradores, para tornar chamadas do Discord mais acessíveis a pessoas surdas e com deficiência auditiva. O aplicativo oferece legendas pessoais identificadas por participante, permitindo acompanhar de forma independente quem disse cada frase durante uma conversa. A interface reúne seleção de servidor, canal, participantes e uma janela de legendas; o reconhecimento de voz é processado localmente com um modelo instalado no computador.

**Status:** versão inicial para Windows. A interface está parcialmente traduzida para português. A precisão das legendas depende do modelo, do áudio e do computador; o modelo Vosk pequeno de português pode cometer erros consideráveis. O áudio só deve ser transcrito com conhecimento dos participantes.

## Instalação no Windows

O instalador do BOBDIK já inclui o aplicativo compilado, as bibliotecas de voz e o modelo Vosk PT-BR. Não é necessário instalar Rust, Node.js ou compilar o projeto para usar o instalador. No primeiro uso, cada pessoa precisa configurar seu próprio bot do Discord. Se o Microsoft WebView2 ainda não estiver instalado, o instalador fará essa etapa adicional e poderá precisar de internet. As instruções para gerar o instalador estão em [installer/README.md](installer/README.md).

O catálogo também oferece o [Parakeet V3 adaptado para português brasileiro](https://huggingface.co/alefiury/parakeet-tdt-v3-ptBR-30s-onnx), na variante int8. O download é separado, de aproximadamente 673 MB; o modelo é distribuído sob licença CC BY 4.0, com atribuição aos autores do modelo e à NVIDIA. Selecione-o após a instalação. A precisão e a velocidade dependem do computador, das vozes e da qualidade do áudio.

O [Whisper Large V3 Turbo](https://huggingface.co/openai/whisper-large-v3-turbo) também está disponível para português com download separado de aproximadamente 1,1 GB. Por processar trechos completos, pode produzir legendas mais lentas. O modelo é distribuído sob licença MIT; a versão ONNX vem de `onnx-community/whisper-large-v3-turbo`.

Em Configurações, **Procurar atualizações** consulta a última release do repositório BOBDIK no GitHub. Após confirmação, baixa o instalador completo, verifica o tamanho e SHA-256 publicados pelo GitHub, fecha o app, instala na mesma pasta e o reabre. Os modelos adicionais e as configurações são mantidos. A versão do instalador não é assinada digitalmente; a conferência de hash verifica integridade em relação aos metadados do GitHub, e não equivale a uma assinatura independente.

O mecanismo de voz inclui uma cópia de `layer-speech` do LayerKit (licença MIT) com ajuste para caminhos do Windows contendo acentos. Em computadores cuja página de código não represente os caracteres do caminho, instale o BOBDIK em uma pasta com nome simples, como `C:\Users\Public\BOBDIK`.

A janela de legendas fica acima das outras e deixa os cliques passarem para a janela que estiver atrás. Para abri-la ou fechá-la, use o botão no BOBDIK. Como a janela não recebe o mouse, sua posição não pode ser arrastada diretamente.

## Uso

1. Crie um bot no [Discord Developer Portal](https://discord.com/developers/applications), convide-o para o servidor com permissões de visualizar e conectar a canais de voz e guarde o token em segredo.
2. Abra o BOBDIK, informe o token se necessário, selecione o servidor e o canal e conecte-se.
3. Ative as pessoas que concordaram em ser transcritas e clique em **Abrir legendas**.

O código do aplicativo usa o gerenciador de credenciais do sistema para guardar o token. Não inclua tokens, arquivos de configuração pessoais, modelos baixados ou conversas em repositórios públicos.

## Modelo em português (uso a partir do código-fonte)

O catálogo herdado do ChatterLayer contém modelos em inglês. Para experimentar português, baixe o modelo [vosk-model-small-pt-0.3](https://alphacephei.com/vosk/models/vosk-model-small-pt-0.3.zip), descompacte-o e crie dentro da pasta do modelo um diretório vazio chamado `conf`. Crie também o arquivo `chatterlayer-model.json` com o conteúdo:

```json
{"engine":"vosk","key":"pt-br","label":"Vosk Portugues BR"}
```

Antes de iniciar o programa, defina `CHATTERLAYER_MODEL` com o caminho absoluto para a pasta do modelo. Essa adaptação funciona com a organização antiga do modelo Vosk, mas a precisão é limitada. Modelos de voz são distribuídos separadamente; consulte a licença do modelo antes de redistribuí-lo.

## Compilar a partir do código-fonte

Requisitos para Windows: Node.js 22 ou superior, Rust estável, ferramentas C++ do Visual Studio, CMake e WebView2. Na pasta do repositório:

```powershell
npm ci
node scripts/fetch-runtimes.js
npm run build
```

A construção original e os testes são descritos em [README-CHatterLayer.md](README-CHatterLayer.md). O código original da camada de voz depende de [LayerKit](https://github.com/ruptz/LayerKit).

## Créditos e licença

Desenvolvido por [Ephemeros](https://ephemeros.com.br), a partir do ChatterLayer criado por ruptz e colaboradores. O código mantém a licença MIT e o aviso de direitos autorais original em [LICENSE](LICENSE).
