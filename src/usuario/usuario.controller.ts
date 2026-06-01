import { Body, Controller, Get, Post, Put,Param, Delete} from "@nestjs/common";
import { UsuarioRepository } from "./usuario.repository";
import { CriaUsuarioDTO } from "./dto/CriaUsuarioDTO";
import { UsuarioEntity } from "./usuario.entity";
import { v4 as uuid} from "uuid"
import { ListaUsuario } from "./dto/ListaUsuario.DTO";
import { AtualizaUsuarioDTO } from "./dto/AtualizaUsuario.DTO";

@Controller('/usuarios')
export class UsuarioController {
    
    constructor(private usuarioRepository: UsuarioRepository){
        
    }

        

    @Post()
    async criaUsuario(@Body() dadosDoUsuario:CriaUsuarioDTO    ) {
        const usuarioEntity = new UsuarioEntity();
        usuarioEntity.email = dadosDoUsuario.email;
        usuarioEntity.senha = dadosDoUsuario.senha;
        usuarioEntity.nome = dadosDoUsuario.nome;
        usuarioEntity.id = uuid();

       await  this.usuarioRepository.salvar(usuarioEntity);
       return {
        usuario: new ListaUsuario(usuarioEntity.id,usuarioEntity.nome),
        message: "usuario criado com sucesso"}

           
    }

    @Get()
    async listUsuarios(){
        const usuariosSalvos = await this.usuarioRepository.listar()
        const usuariosLista  = usuariosSalvos.map(
            usuario => new ListaUsuario(
                usuario.id,
                usuario.nome,
            )
        );
        return usuariosLista ;  
        
    }
    @Put('/:id')
    async atualizaUsuario(
    @Param('id') id: string,
    @Body() novosDados: AtualizaUsuarioDTO
) {
    const usuarioAtualizado = await this.usuarioRepository.atualizar(
        id,
        novosDados  
    );

    return {
        usuario: usuarioAtualizado,
        message: "Usuário atualizado com sucesso"
    };
}
    @Delete('/:id')
    async removeUsuario (@Param('id') id: string){
    const  usuarioRemovido = await this.usuarioRepository.remove(id);

    return {
        usuario: usuarioRemovido,
        message: 'Usuario removido com sucesso'
    }
    }
}    