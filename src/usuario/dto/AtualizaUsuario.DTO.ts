import { IsEmail, IsNotEmpty, IsOptional, IsString, MinLength } from "class-validator";
import { emailEhUnico } from "./validacao/email-eh-unico-validator";

export class AtualizaUsuarioDTO{
  
    @IsNotEmpty({message: "O nome não pode ser vazio"})
    @IsOptional()
    nome: string;

    @IsEmail(undefined, {message: "o email informado é invalido"})
    @emailEhUnico({message:"já existe um usuário com este email"})
    @IsOptional()
    email: string;

    @MinLength(6, {message:"A senha precisa ter no minimo 6 caracteres"})
    @IsOptional()
    senha: string;

    
}