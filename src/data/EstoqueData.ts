import { conexao } from "@/lib/conexao";
import { Estoque } from "@/classes/Estoque"
import { Ferramenta } from "@/classes/Ferramenta";

export async function listarEstoque() {
    const [resultado] = await conexao.query(
        "SELECT * FROM  Estoque"
    );
    return resultado;
}

export async function buscarEstoquePorId(id: number) {
    const [resultado]: any = await conexao.query(
        "SELECT * FROM Estoque WHERE ferramenta_id=?"
        [id]
    );
    return resultado[0];
}

export async function cadastrarEstoque(estoque: Estoque) {
    const [resultado]: any = await conexao.query(
        "INSERT INTO estoques (ferramenta_id, quantidade, quantidade_minima, localizacao) VALUES (?,?,?,?)",
        [
            estoque.ferramenta_id,
            estoque.quantidade,
            estoque.quantidade_minima,
            estoque.localizacao

        ]
    );
    return resultado.insertId;
}

export async function editarEstoque(ferramenta_id: number, estoque: Estoque) {
    const [resultado]: any = await conexao.query(
    "UPDATE estoques SET quantidade = ?, quantidade_minima = ?, localizacao =? WHERE ferramenta_id=?"
    [
        estoque.quantidade,
        estoque.quantidade_minima,
        estoque.localizacao,
        ferramenta_id
    ]
    );
    return resultado.affectedRows > 0;
    
}
export async function deletarEstoque(ferramenta_id: number) {
    const [resultado]: any = await conexao.query(
        "DELETE FROM estoques WHERE ferramenta_id= ?",
        [ferramenta_id]
    );
    return resultado.affectedRows >0; 
    
}