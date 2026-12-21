'use strict';
(() => {
 const strings = {
 'Source':'Chamada','Output':'Legendas','Style':'Aparência','Sharing':'Compartilhar','Filter':'Filtro','Log':'Registro','Setup':'Configuração',
 'Follow':'Seguir', 'Following':'Seguindo', 'This is me':'Sou eu', 'Me':'Eu', 'Reset':'Restaurar', 'This PC · microphone':'Este computador · microfone', 'Connect':'Conectar','Disconnect':'Desconectar','Start':'Iniciar','Stop':'Parar','Pause captions':'Pausar legendas','Resume captions':'Retomar legendas',
 'What gets captioned':'Configure sua chamada','Listen to':'Ouvir','Discord call':'Chamada do Discord','My mic':'Meu microfone','Both':'Ambos',
 'Discord bot token':'Token do bot do Discord','Show':'Mostrar','Hide':'Ocultar','Encrypted by your OS keystore.':'Protegido pelo gerenciador de credenciais do Windows.',
 'How do I make a bot?':'Como criar um bot?','Server':'Servidor','Sign in':'Entrar','Refresh':'Atualizar','Voice channel':'Canal de voz',
 'Invite the bot to another server':'Convidar o bot para outro servidor','Only channels your bot can join are selectable.':'Você pode escolher os canais aos quais o bot tem acesso.',
 'Enter a channel ID manually':'Informar o ID do canal','Voice channel ID':'ID do canal de voz','Speech model':'Modelo de voz','Get models':'Gerenciar modelos',
 'More accurate models use more memory and CPU.':'Modelos mais precisos podem exigir mais memória e processamento.','Monitor':'Prévia','Channels':'Participantes',
 'Connect to see who’s in the voice channel.':'Conecte-se para ver quem está na chamada.','Captions appear here as people speak.':'As legendas aparecem aqui enquanto as pessoas falam.',
 'Only channels switched on are transcribed, and you can switch anyone mid-call.':'Somente as pessoas ativadas são transcritas. Você pode mudar isso durante a chamada.',
 'Click a name to change how it reads on captions.':'Clique em um nome para alterar como ele aparece na legenda.',
 'Nobody else is in the voice channel yet.':'Ainda não há outras pessoas no canal de voz.', 'Signed in':'Conectado', 'Signing in…':'Entrando…', 'Not signed in.':'Ainda não conectado.', 'Paste your bot token — it signs in by itself.':'Cole o token do bot para conectar.', 'Invite the bot to a server':'Convidar o bot para um servidor', 'Sign-in failed — check your bot token.':'Falha ao entrar. Confira o token do bot.', 'Sign in to list your servers and voice channels.':'Entre para ver seus servidores e canais de voz.', 'Standby':'Em espera','Connecting':'Conectando','On air':'Conectado','Fault':'Erro','Clear':'Limpar','Report a problem':'Relatar problema',
 'App settings':'Configurações','Appearance':'Aparência','Match system':'Usar tema do sistema','Light':'Claro','Dark':'Escuro','Close':'Fechar',
 'Pause ends line':'Pausa encerra a frase','Sensitivity':'Sensibilidade','Microphone':'Microfone','Checking model…':'Verificando modelo…',
 'ChatterLayer · Runs on this PC':'BOBDIK · Processamento neste computador','Paste the bot token':'Cole o token do bot','Add it to OBS':'Exibição das legendas',
 'OBS not connected':'Janela não conectada','Show speaker names':'Mostrar nomes','Clear captions':'Limpar legendas','Send test caption':'Enviar legenda de teste',
 'Keep running in the tray when closed':'Continuar na bandeja ao fechar', 'Start with the computer, in the tray':'Iniciar com o computador', 'Global hotkeys':'Atalhos globais', 'Copy':'Copiar', 'Hold':'Tempo de exibição', 'Live partial text':'Mostrar texto enquanto a pessoa fala', 'Speaker names':'Nomes dos participantes', 'Port':'Porta', 'Change it if something else already uses 8777.':'Altere se a porta já estiver em uso.', 'Check for updates':'Verificar atualizações', 'Show config file':'Mostrar arquivo de configuração', 'Caption style':'Estilo das legendas', 'Live in OBS as you change it':'Alterações em tempo real', 'How captions look on stream':'Como aparecem as legendas', 'Bottom':'Embaixo', 'Top':'Em cima', 'Alignment':'Alinhamento', 'Left':'Esquerda', 'Centre':'Centro', 'Right':'Direita', 'Max width':'Largura máxima', 'Off':'Desligado', 'Font':'Fonte', 'Fonts folder':'Pasta de fontes', 'Custom CSS':'CSS personalizado', 'Text size':'Tamanho do texto','Max lines':'Máximo de linhas','Position':'Posição','Background':'Fundo','Look':'Estilo','Card':'Balão','Subtitle box':'Caixa de legenda','Text only':'Somente texto'
 };
 Object.assign(strings, {
  'The people in a Discord voice call, heard through your bot.':'As pessoas na chamada do Discord serão ouvidas pelo seu bot.',
  'ChatterLayer will join this channel and list everyone in it.':'O BOBDIK entrará neste canal e mostrará os participantes.',
  'Only channels switched on are transcribed, and you can switch anyone mid-call.\n          Click a name to change how it reads on captions.':'Somente os participantes ativados serão transcritos. Clique em um nome para alterá-lo na legenda.',
  'No model installed':'Nenhum modelo instalado', 'Hide':'Ocultar', 'Download':'Baixar', 'Installed':'Instalado', 'Remove':'Remover',
  'Starting…':'Iniciando…', 'Downloading…':'Baixando…', 'Retry':'Tentar novamente',
  'Recommended':'Recomendado', 'Recommended for lighter PCs':'Recomendado para computadores mais simples',
  'No servers with voice channels':'Nenhum servidor com canal de voz', 'System default':'Padrão do sistema',
  'Enter a channel ID manually':'Informar o ID do canal manualmente',
  'Needs Developer Mode in Discord. Overrides the pickers above.':'Ative o modo desenvolvedor no Discord. O ID informado substitui a seleção acima.',
  'Overlay preview':'Prévia das legendas', 'Text colour':'Cor do texto', 'Outline':'Contorno', 'Reset style':'Restaurar estilo',
  'Minimise':'Minimizar', 'Maximise':'Maximizar', 'Sections':'Categorias',
  'Show config file':'Mostrar arquivo de configuração', 'Word filter':'Filtro de palavras',
  'Puts a line on the overlay the same way speech does, so you can size the source in OBS without being in a call.':'Mostra uma legenda de teste para ajustar a exibição.',
  'Opens Discord in your browser, with View Channel and Connect already ticked':'Abre a página do Discord para convidar o bot.',
  'Opens chatterlayer.com in your browser':'Saiba como criar um bot do Discord.',
  'Opens a bug report on GitHub with your version, system and this log filled in. Your token is never included, and nothing is sent until you submit it.':'Abre um relatório de problema no GitHub. Seu token não é incluído.',
  'Keyboard or game audio setting captions off? Lower the sensitivity. Quiet words going missing? Raise it.':'Se o teclado ou jogo acionar as legendas, reduza a sensibilidade. Se falas baixas não aparecerem, aumente.',
  'Closing the window hides it instead of ending the call, so a stray click can’t cut your captions mid-stream. Quit on the tray icon always quits.':'Ao fechar a janela, o programa continua na bandeja. Para encerrá-lo, use o ícone na bandeja do Windows.',
  'Signs in to Discord and waits. Nobody is captioned and nothing is shared until you press Connect.':'Conecta o bot ao Discord e aguarda. As legendas começam quando você clicar em Conectar.',
  'Work while a game has focus. They take those keys from every other app.':'Funcionam enquanto outro aplicativo está em foco e usam essas teclas globalmente.',
  'Live in OBS as you change it':'As alterações aparecem na prévia',
  'How captions look on stream':'Aparência das legendas',
  'One URL, pasted into an OBS Browser source. The page is already transparent.':'Ajuste a exibição das legendas e faça um teste.',
  'Type the name of any font installed on this PC. Fonts that aren’t installed, or that co-streamers don’t have, go in the fonts folder (.ttf, .otf, .woff, .woff2). The overlay serves them itself, and each one’s name is its file name without the extension.':'Informe o nome de uma fonte instalada ou coloque arquivos de fonte na pasta de fontes.',
  'Only channels switched on are transcribed, and you can switch anyone mid-call.':'Somente os participantes ativados serão transcritos.',
  'Click a name to change how it reads on captions.':'Clique em um nome para alterá-lo na legenda.',
  'ChatterLayer':'BOBDIK'
 });
 Object.assign(strings, {
  'Only channels switched on are transcribed, and you can switch anyone mid-call. Click a name to change how it reads on captions.':'Somente os participantes ativados são transcritos. Clique em um nome para alterá-lo na legenda.',
  'OBS not connected':'Janela não conectada', 'OBS connected':'Janela conectada',
  'Loading model':'Carregando modelo', 'Model fault':'Erro no modelo', 'Linking':'Conectando', 'Paused':'Pausado',
  'Checking…':'Verificando…', 'Unpacking…':'Extraindo…', 'Copied':'Copiado', 'Cleared.':'Limpo.',
  'No voice channel here that the bot can join.':'Não há canal de voz acessível ao bot neste servidor.',
  'Invite the bot to your server — its channels appear here by themselves.':'Convide o bot para seu servidor. Os canais aparecerão aqui.',
  'No OS keystore here — the token is stored in plain text. Keep the config file private.':'O armazenamento seguro não está disponível. Mantenha o arquivo de configuração privado.',
  'Source':'Chamada', 'Output':'Legendas', 'Style':'Aparência', 'Log':'Registro',
  'Caption style':'Estilo das legendas', 'Position':'Posição', 'Alignment':'Alinhamento',
  'Text size':'Tamanho do texto', 'Hold':'Tempo de exibição', 'Max lines':'Máximo de linhas',
  'Live partial text':'Exibir texto parcial', 'Speaker names':'Nome dos participantes',
  'What’s new':'Novidades', 'Got it':'Entendi', 'Full release notes':'Notas completas',
  'Stay in the call but send nothing to the stream. The overlay is cleared at once.':'Pausa as legendas sem sair da chamada.',
  'Right-click the channel, then Copy Channel ID':'Clique com o botão direito no canal e copie seu ID.',
  'Default (Segoe UI)':'Padrão (Segoe UI)', 'Show config file':'Mostrar arquivo de configuração',
  'No servers with voice channels':'Nenhum servidor com canal de voz',
  'Asks GitHub at launch whether a newer release exists. Nothing is downloaded. The only request ChatterLayer makes on its own.':'Consulta o GitHub ao iniciar para verificar se existe uma versão mais recente.',
  'Live in OBS as you change it':'Prévia em tempo real'
 });
 function translate(node) {
   if (node.nodeType === Node.TEXT_NODE) {
     const value=node.nodeValue, trimmed=value.trim(); let translated=strings[trimmed] || strings[trimmed.replace(/\s+/g,' ')]; if (!translated && /^\d+ on$/.test(trimmed)) translated=trimmed.replace(' on', ' ativos'); if (!translated && trimmed.startsWith('Signed in as ')) translated=trimmed.replace('Signed in as ', 'Conectado como '); if (!translated && trimmed.includes('ChatterLayer')) translated=trimmed.replaceAll('ChatterLayer','BOBDIK');
     if (translated && translated !== trimmed) node.nodeValue=value.replace(trimmed, translated);
   } else if (node.nodeType === Node.ELEMENT_NODE && !['SCRIPT','STYLE','TEXTAREA'].includes(node.tagName)) {
     for (const attr of ['placeholder','title','aria-label']) { const s=node.getAttribute(attr); if(s && strings[s]) node.setAttribute(attr,strings[s]); }
     for (const child of node.childNodes) translate(child);
   }
 }
 translate(document.body);
 const observer=new MutationObserver(records => { for(const r of records) { if(r.type==='characterData') translate(r.target); else for(const n of r.addedNodes) translate(n); } });
 observer.observe(document.body,{subtree:true,childList:true,characterData:true});
 document.getElementById('bobdik-overlay').addEventListener('click', async (event) => {
   const button = event.currentTarget;
   button.disabled = true;
   try {
     const open = await window.__TAURI__.core.invoke('toggle_caption_window');
     button.textContent = open ? 'Fechar legendas' : 'Abrir legendas';
     button.setAttribute('aria-pressed', String(open));
   } catch(error) { alert('Não foi possível alterar a janela de legendas: '+String(error)); }
   finally { button.disabled = false; }
 });
})();

