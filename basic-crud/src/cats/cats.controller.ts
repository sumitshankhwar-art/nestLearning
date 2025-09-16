import { Controller,Get,Query,Post,Put,Param,Body,Delete,HttpCode,NotFoundException} from '@nestjs/common';
import { CreateCatDto } from './dto/create-cat.dto';
import { ListAllEntities } from './dto/listall.dto'; 
import { CatsService } from './cats.service';
import {Cat} from '../interfaces/cat.interface';

@Controller('cats')
export class CatsController {

    constructor(private catsService:CatsService){}

    @Post()
    @HttpCode(201)
    create(@Body() createCatDto:CreateCatDto){
        this.catsService.create(createCatDto);
        return "a new cat is created";
    }

    @Get()
    async findAll():Promise<Cat[]>{
        return this.catsService.findAll() ;
    }

    @Get(':id')
    findOne(@Param('id') id:string){
        if(id==='0'){
            throw new NotFoundException(`cat with id ${id} is not found`);
        }
        return `this action returns #${id} cat`;
    }

    @Put(':id')
    updateOne(@Param('id')id:string,@Body() updateCatInfo:CreateCatDto){
        return `cat with ${id} is updated`;
    }

    @Delete(':id')
    @HttpCode(204)
    remove(@Param('id') id:string){
        return `cat with ${id} is removed`;
    }
}
