import { IsEmail, IsNotEmpty, IsString, MinLength } from "class-validator";
import { emailEhUnico } from "./validacao/email-eh-unico-validator";

export class CriaUsuarioDTO{
  
    @IsNotEmpty({message: "O nome não pode ser vazio"})
    nome: string;

    @IsEmail(undefined, {message: "o email informado é invalido"})
    @emailEhUnico({message:"já existe um usuário com este email"})
    email: string;

    @MinLength(6, {message:"A senha precisa ter no minimo 6 caracteres"})
    senha: string;

    
}