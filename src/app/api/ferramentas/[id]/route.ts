import { NextResponse } from "next/server";
import { Ferramenta } from "@/classes/Ferramenta";
import { buscarFerramentaPorId, editarFerramenta, deletarFerramenta } from "@/data/FerramentaData";



type Params = {
    params: Promise<{
        id: string;
    }>;

};

export async function GET(request: Request, { params }: Params) {
    const { id } = await params;
    const idFerramenta = Number(id);


    if (isNaN(idFerramenta)) {
        return NextResponse.json(
            { erro: "id Invalido" },
            { status: 400 }
        );
    };

    const ferramenta = await buscarFerramentaPorId (idFerramenta);

    if(!ferramenta){
        return NextResponse.json(
            {erro: "Ferramenta não encontrada"},
            {status:404}
        );
    };

    return NextResponse.json(
        ferramenta,
        {status:200}
    );

}
