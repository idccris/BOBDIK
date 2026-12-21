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
 function translate(node) {
   if (node.nodeType === Node.TEXT_NODE) {
     const value=node.nodeValue, trimmed=value.trim(); let translated=strings[trimmed]; if (!translated && /^\d+ on$/.test(trimmed)) translated=trimmed.replace(' on', ' ativos'); if (!translated && trimmed.startsWith('Signed in as ')) translated=trimmed.replace('Signed in as ', 'Conectado como ');
     if (translated && translated !== trimmed) node.nodeValue=value.replace(trimmed, translated);
   } else if (node.nodeType === Node.ELEMENT_NODE && !['SCRIPT','STYLE','TEXTAREA'].includes(node.tagName)) {
     for (const attr of ['placeholder','title','aria-label']) { const s=node.getAttribute(attr); if(s && strings[s]) node.setAttribute(attr,strings[s]); }
     for (const child of node.childNodes) translate(child);
   }
 }
 translate(document.body);
 const observer=new MutationObserver(records => { for(const r of records) { if(r.type==='characterData') translate(r.target); else for(const n of r.addedNodes) translate(n); } });
 observer.observe(document.body,{subtree:true,childList:true,characterData:true});
 document.getElementById('bobdik-overlay').addEventListener('click', async () => {
   try { await window.__TAURI__.core.invoke('open_caption_window'); }
   catch(error) { alert('Não foi possível abrir as legendas: '+String(error)); }
 });
})();

