Option Explicit
Dim shell, fso, wmi, pid, installer, folder, result
Set shell = CreateObject("WScript.Shell")
Set fso = CreateObject("Scripting.FileSystemObject")
Set wmi = GetObject("winmgmts:\\.\root\cimv2")
pid = CLng(WScript.Arguments(0))
installer = WScript.Arguments(1)
folder = WScript.Arguments(2)
Do While wmi.ExecQuery("SELECT ProcessId FROM Win32_Process WHERE ProcessId=" & pid).Count > 0
  WScript.Sleep 500
Loop
result = shell.Run(Chr(34) & installer & Chr(34) & " /S /D=" & folder, 0, True)
If result = 0 Then
  shell.Run Chr(34) & folder & "\Iniciar BOBDIK.vbs" & Chr(34), 1, False
Else
  MsgBox "Não foi possível instalar a atualização. Código: " & result, 16, "BOBDIK"
End If
