import { validarAluno } from "../src/services/alunoService.js";

describe("validação aluno", ()=>{
  it("formata aluno válido", ()=>{
    const r=validarAluno({nome:"Fernando", email:"TESTE@EMAIL.COM"});
    expect(r).toEqual({nome:"Fernando", email:"teste@email.com"});
  });

  it("retorna null se faltar dados", ()=>{
    expect(validarAluno({nome:""})).toBeNull();
  });
});
