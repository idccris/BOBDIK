Option Explicit
Dim shell, fso, base
Set shell = CreateObject("WScript.Shell")
Set fso = CreateObject("Scripting.FileSystemObject")
base = fso.GetParentFolderName(WScript.ScriptFullName)
shell.Environment("PROCESS")("CHATTERLAYER_MODEL") = base & "\modelos\vosk-model-small-pt-0.3"
shell.Environment("PROCESS")("CHATTERLAYER_MODELS_DIR") = base & "\modelos"
shell.Run Chr(34) & base & "\BOBDIK.exe" & Chr(34), 1, False
