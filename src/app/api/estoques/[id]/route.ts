import { NextResponse } from "next/server";
import { Estoque } from "@/classes/Estoque";
import { buscarEstoquePorId, editarEstoque, deletarEstoque } from "@/data/EstoqueData";

type Params = {
    params: Promise<{
        id: Number;
    }>;
};

export async function  GET (request : Request, { params }: Params) {
    const {id} = await params;
    const idEstoque = Number(id);


    if(isNaN(idEstoque)){
        return NextResponse.json(
            { erro: "Id invalido" },
            { status: 400 }
        );
    };

    const estoque = await buscarEstoquePorId (idEstoque);

    if(!estoque){
        return NextResponse.json(
            { erro: "Estoque nao encontrado"},
            {status:404}
        );
    };
    return NextResponse.json(
        estoque,
        {status:200}
    );

}


export async function PUT(request : Request, {params} : Params) {
    const [id] = await params;
    const idEstoque = Number(id);
    const body = await request.json();

    if(isNaN(idEstoque)){
        return NextResponse.json(
            {erro: "Id invalido"}
            {status: 400}
        );
    };

    const estoque = new Estoque(
        idEstoque,
        Number(body.idFerramenta),
        Number(body.quantidade),
        Number(body.quantidade_minima),
        body.localizacao
    );

    const erro = estoque.validar();

    if(erro){
        return NextResponse.json(
            {erro : erro},
            {status:400}
        );
    }

    const resultado = await editarEstoque(idEstoque, estoque);

    if(!resultado){
        return NextResponse.json(
            {erro: "Estoque nao Encontrado"}
            {status:404}
        );
    }

    return NextResponse.json(
        {mensagem: "Estoque atualizado com Sucesso"},
        {status:200}
    );
    
}

export async function DELETE(request:Request, {params}: Params) {
    const { id } = await params;
    const idEstoque = Number(id);

    if(isNaN(idEstoque)){
        return NextResponse.json(
            {erro: "id invalido"},
            {status: 400}
        );
    }
    const resultado = await deletarEstoque(idEstoque);

    if(!resultado){
        return NextResponse.json(
            {erro: "FEstoque nao encontrado"}
            {status: 404}
        );
    }
    return NextResponse.json(
        {mensagem: "Estoque excluido com sucesso"}
        {status:200}
    );
    
}
    