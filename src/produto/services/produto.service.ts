import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { DeleteResult, ILike, Repository } from "typeorm";
import { Produto } from "../entities/produto.entity";
import { CategoriaService } from "../../categoria/services/categoria.service";

@Injectable()
export class ProdutoService{

    constructor(
        @InjectRepository(Produto)
        private produtoRepository : Repository<Produto>,
        private categoriaService : CategoriaService,

    ){}


    
    async findAll(): Promise<Produto[]>{
        return await this.produtoRepository.find();
        
    }

    async findById(id:number):Promise<Produto>{
        const produto = await this.produtoRepository.findOne({
            where:{
                id,
            },
           
        });

        if(!produto)
            throw new HttpException('Produto não encontrada!', HttpStatus.NOT_FOUND);

        return produto;
    }

    async findAllByTitulo(titulo:string):Promise<Produto[]>{
        return await this.produtoRepository.find({
            where:{
                titulo: ILike(`%${titulo}%`)
            },
          
        });
    }

    async create(produto: Produto): Promise<Produto> {

  
    if (!produto.categoria || !produto.categoria.id) {
        throw new HttpException(
            'Categoria inválida',
            HttpStatus.BAD_REQUEST
        );
    }

    let categoria = await this.categoriaService.findById(produto.categoria.id);

    categoria = produto.categoria;

    return await this.produtoRepository.save(produto);
}

    async update(produto:Produto):Promise<Produto>{
        console.log(produto);
        
        await this.findById(produto.id);

        return await this.produtoRepository.save(produto);
    }

    async delete (id:number): Promise<DeleteResult>{
        await this.findById(id);

        return await this.produtoRepository.delete(id);
    }

}