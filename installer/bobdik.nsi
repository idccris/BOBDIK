Unicode true
!include "MUI2.nsh"
!include "LogicLib.nsh"
!include "x64.nsh"
Name "BOBDIK V1"
!ifdef TESTE
OutFile "BOBDIK-Instalador-Teste.exe"
!else
OutFile "..\BOBDIK-Instalador-V1.3.0.exe"
!endif
InstallDir "$LOCALAPPDATA\Programs\BOBDIK"
InstallDirRegKey HKCU "Software\Ephemeros\BOBDIK" "InstallDir"
RequestExecutionLevel user
SetCompressor zlib
ShowInstDetails show
!define MUI_ABORTWARNING
!define MUI_WELCOMEPAGE_TITLE "Instalar o BOBDIK"
!define MUI_WELCOMEPAGE_TEXT "Legendas pessoais para chamadas do Discord.$\r$\n$\r$\nFeche o BOBDIK antes de continuar. O modelo de portugues ja esta incluido."
!define MUI_FINISHPAGE_RUN
!define MUI_FINISHPAGE_RUN_TEXT "Abrir BOBDIK agora"
!define MUI_FINISHPAGE_RUN_FUNCTION StartBOBDIK
!insertmacro MUI_PAGE_WELCOME
!insertmacro MUI_PAGE_DIRECTORY
!insertmacro MUI_PAGE_INSTFILES
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "PortugueseBR"
Function .onInit
  ${IfNot} ${RunningX64}
    MessageBox MB_ICONSTOP "O BOBDIK precisa de Windows de 64 bits."
    Abort
  ${EndIf}
FunctionEnd
Function StartBOBDIK
  Exec '"$SYSDIR\wscript.exe" "$INSTDIR\Iniciar BOBDIK.vbs"'
FunctionEnd
Section "BOBDIK"
  SetShellVarContext current
!ifndef TESTE
  SetRegView 32
  ReadRegStr $0 HKLM "SOFTWARE\Microsoft\EdgeUpdate\Clients\{F3017226-FE2A-4295-8BDF-00C3A9A7E4C5}" "pv"
  ${If} $0 == ""
    ReadRegStr $0 HKCU "SOFTWARE\Microsoft\EdgeUpdate\Clients\{F3017226-FE2A-4295-8BDF-00C3A9A7E4C5}" "pv"
  ${EndIf}
  ${If} $0 == ""
  ${OrIf} $0 == "0.0.0.0"
    DetailPrint "Instalando Microsoft WebView2. Esta etapa pode usar internet."
    InitPluginsDir
    SetOutPath "$PLUGINSDIR"
    File "payload\MicrosoftEdgeWebview2Setup.exe"
    ExecWait '"$PLUGINSDIR\MicrosoftEdgeWebview2Setup.exe" /silent /install' $1
    ${If} $1 != 0
    ${AndIf} $1 != 3010
      MessageBox MB_ICONSTOP "Nao foi possivel instalar o Microsoft WebView2 (codigo $1). Verifique a conexao e tente novamente."
      Abort
    ${EndIf}
  ${EndIf}
!endif
  SetOutPath "$INSTDIR"
  File "payload\BOBDIK.exe"
  File "payload\Iniciar BOBDIK.vbs"
  File "payload\LICENSE-ChatterLayer.txt"
  File "payload\LICENSE-Vosk-Modelo.txt"
  SetOutPath "$INSTDIR\vosk"
  File /r "payload\vosk\*"
  SetOutPath "$INSTDIR\onnxruntime"
  File /r "payload\onnxruntime\*"
  SetOutPath "$INSTDIR\modelos\vosk-model-small-pt-0.3"
  File /r "payload\modelos\vosk-model-small-pt-0.3\*"
  CreateDirectory "$INSTDIR\modelos\vosk-model-small-pt-0.3\conf"
!ifndef TESTE
  WriteUninstaller "$INSTDIR\Desinstalar BOBDIK.exe"
  WriteRegStr HKCU "Software\Ephemeros\BOBDIK" "InstallDir" "$INSTDIR"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\BOBDIK" "DisplayName" "BOBDIK"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\BOBDIK" "DisplayVersion" "1.3.0"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\BOBDIK" "Publisher" "Ephemeros"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\BOBDIK" "UninstallString" '$\"$INSTDIR\Desinstalar BOBDIK.exe$\"'
  WriteRegDWORD HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\BOBDIK" "NoModify" 1
  WriteRegDWORD HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\BOBDIK" "NoRepair" 1
  CreateDirectory "$SMPROGRAMS\BOBDIK"
  CreateShortcut "$SMPROGRAMS\BOBDIK\BOBDIK.lnk" "$SYSDIR\wscript.exe" '$\"$INSTDIR\Iniciar BOBDIK.vbs$\"' "$INSTDIR\BOBDIK.exe"
  CreateShortcut "$DESKTOP\BOBDIK.lnk" "$SYSDIR\wscript.exe" '$\"$INSTDIR\Iniciar BOBDIK.vbs$\"' "$INSTDIR\BOBDIK.exe"
!endif
SectionEnd
Section "Uninstall"
  SetShellVarContext current
  Delete "$DESKTOP\BOBDIK.lnk"
  Delete "$SMPROGRAMS\BOBDIK\BOBDIK.lnk"
  RMDir "$SMPROGRAMS\BOBDIK"
  !include "uninstall-files.nsh"
  Delete "$INSTDIR\Desinstalar BOBDIK.exe"
  RMDir "$INSTDIR"
  DeleteRegKey HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\BOBDIK"
  DeleteRegKey HKCU "Software\Ephemeros\BOBDIK"
SectionEnd
