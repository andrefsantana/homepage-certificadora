<?php
header('Content-Type: application/json; charset=UTF-8');

// Configurações
$destinatario = "contato@certilife.com.br";
$assunto = "Novo contato pelo site";

// Validação básica
$nome     = trim($_POST['nome'] ?? '');
$telefone = trim($_POST['telefone'] ?? '');
$email    = filter_var($_POST['email'] ?? '', FILTER_VALIDATE_EMAIL);
$motivo   = trim($_POST['motivo'] ?? '');
$mensagem = trim($_POST['mensagem'] ?? '');

if(!$nome || !$telefone || !$email || !$motivo || !$mensagem){
    echo json_encode(['sucesso' => false, 'mensagem' => 'Preencha todos os campos corretamente.']);
    exit;
}

// Monta o corpo do e-mail
$conteudo = "
Nome: {$nome}
Telefone: {$telefone}
Email: {$email}
Motivo: {$motivo}

Mensagem:
{$mensagem}
";

// Codifica o nome no formato MIME para suportar acentos no cabeçalho
$nome_codificado = '=?UTF-8?B?' . base64_encode($nome) . '?=';

// Cabeçalhos
$headers  = "From: {$nome_codificado} <{$email}>\r\n";
$headers .= "Reply-To: {$email}\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

// Envia
if(mail($destinatario, $assunto, $conteudo, $headers)){
    echo json_encode(['sucesso' => true, 'mensagem' => 'Seu contato foi enviado com sucesso! Obrigado.']);
} else {
    echo json_encode(['sucesso' => false, 'mensagem' => 'Não foi possível enviar o e-mail. Tente pelo botão FALE CONOSCO.']);
}
