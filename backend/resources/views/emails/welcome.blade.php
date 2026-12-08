<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Bem-vindo ao Golden Fiecfy</title>
</head>
<body style="margin:0;padding:0;background-color:#09090b;font-family:Arial,Helvetica,sans-serif;color:#f4f4f5;">
    <table width="100%" cellpadding="0" cellspacing="0" style="padding:32px 16px;">
        <tr>
            <td align="center">
                <table width="100%" style="max-width:560px;background-color:#18181b;border-radius:12px;border:1px solid #27272a;padding:32px;">
                    <tr>
                        <td>
                            <h1 style="margin:0 0 16px;font-size:24px;color:#22c55e;">
                                Bem-vindo(a) ao Golden Fiecfy, {{ $user->name }}!
                            </h1>
                            <p style="margin:0 0 16px;font-size:15px;line-height:1.6;color:#d4d4d8;">
                                Sua conta foi criada com sucesso usando o e-mail <strong>{{ $user->email }}</strong>.
                            </p>
                            <p style="margin:0 0 24px;font-size:15px;line-height:1.6;color:#d4d4d8;">
                                Agora você já pode fazer login, explorar artistas, álbuns, ouvir suas faixas favoritas e montar suas próprias playlists personalizadas.
                            </p>
                            <p style="margin:0;font-size:13px;color:#71717a;">
                                Bom som!<br>
                                Equipe Golden Fiecfy
                            </p>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
