import { HttpException, HttpStatus, Injectable, Param } from "@nestjs/common";
import { Categoria} from "../entities/categoria.entity";
import { DeleteResult, ILike, Repository } from "typeorm";
import { InjectRepository } from "@nestjs/typeorm";



@Injectable()
export class CategoriaService{

    constructor(
        @InjectRepository(Categoria)
        private categoriaRepository: Repository<Categoria>,
    
    ){}
    
    //findById
    async findById (id:number):Promise<Categoria>{
        const categoria = await this.categoriaRepository.findOne({
            where:{
                id,
            },
            relations:{
                produto:true
            }
        });
        if(!categoria)
            throw new HttpException("Categoria não encontrada", HttpStatus.NOT_FOUND);
        
        return categoria;
    }

    //findAll

    async findAll(): Promise<Categoria[]>{
        return await this.categoriaRepository.find();
    }

    //findByEstiloJogo

    async findByEstiloJogo(estiloJogo:string):Promise<Categoria[]>{
        const estiloJogoCategoria = await this.categoriaRepository.find({
            where:{
                estiloJogo: ILike (`%${estiloJogo}%`)
            },
        });
        if(estiloJogoCategoria.length === 0){
            throw new HttpException('Estilo de jogo não encontrado', HttpStatus.NOT_FOUND)};

        return estiloJogoCategoria;
    } 

    //create
      async create(categoria:Categoria ):Promise<Categoria>{
        return await this.categoriaRepository.save(categoria);
    }


    //update
    async update(categoria:Categoria):Promise<Categoria>{
        await this.findById(categoria.id);
        return await this.categoriaRepository.save(categoria);
    }


    //delete
     async delete(id:number):Promise<DeleteResult>{
        await this.findById(id)
        return await this.categoriaRepository.delete(id)
    }
}