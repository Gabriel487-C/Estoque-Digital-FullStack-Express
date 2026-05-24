const form = document.getElementById("subform");

form.addEventListener("submit", async (e) =>{
    e.preventDefault();
    const nome = document.getElementById("nome1").value;
    const quantidade = document.getElementById("qnt1").value;
    const unidade = document.getElementById("Unidade1").value;
    const codigo = document.getElementById("codigo1").value;
    const marca = document.getElementById("marca1").value;
    const categoria = document.getElementById("Catergoria1").value;
    const acabamento = document.getElementById("acabamento1").value;
    const referencia = document.getElementById("referencia1").value;
    const base = document.getElementById("base1").value;
    
    

    const dados = {
       nome,
       quantidade: Number(quantidade),
       unidade,
       codigo,
       marca,
       categoria,
       acabamento,
       referencia,
       base
    }

    try{

        const resposta = await fetch(
            "http://127.0.0.1:4000/itens",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },

                body:JSON.stringify(dados)
            }
        );

        const resultado = await resposta.json();

        console.log(resultado);
    } catch(erro){
        console.log(erro);
    }
    
});

renderizarItems();

async function renderizarItems(){

    try{

        const resp = await fetch(
            "http://127.0.0.1:4000/itens"
        );

        const itens = await resp.json();

        console.log(itens);

        const boxshow = document.getElementById("show-box");

        boxshow.innerHTML = `
           <div class="filter-btn">
              <h2>Filtrar por:</h2> 
              <select id="marcafilter">
                  <option value="">Todas as marcas</option>
               
                  <option value="SHERWIN-WILLIAMS">SHERWIN-WILLIAMS</option>
                  <option value="KILLING">KILLING</option>
                  <option value="SUVINIL">SUVINIL</option>
                  <option value="CIACOLLOR">CIACOLLOR</option>
                  <option value="RENNER">RENNER</option>
                  <option value="CORAL">CORAL</option>
                  <option value="QUALYVINIL">QUALYVINIL</option>
              </select>

              <select id="baseunidadeFilter">
                  <option value="">Todas</option>   

                  <option value="GL">GL</option>
                  <option value="BD">BD</option>
                  <option value="LT">LT</option>
              </select>

              <select id="categoriaFilter">
                  <option value="">Todas</option>  
                  
                  <option value="ACRILICO">ACRILICO</option>
                  <option value="ESMALTE">ESMALTE</option>
                  <option value="CIMENTO QUEIMADO">CIMENTO QUEIMADO</option>
                  <option value="EPOXI B'AGUA">EPOXI B'AGUA</option>
                  <option value="EPOXI B'SOLVENTE">EPOXI B'SOLVENTE</option>
              </select>

              <button id="filterbutton" class="removebtn" type="button" onclick="getvalues()">FILTRAR</button>
              <button id="allbutton" class="removebtn" type="button" onclick="renderizarItems()">TUDO</button>


           </div>
        `;

        itens.forEach(item =>{

            boxshow.innerHTML += `
            
              <div class="card-item">
                <h3>${item.nome}</h3>

                <p><strong>Quantidade:</strong> ${item.quantidade}</p>

                <p><strong>Unidade:</strong> ${item.unidade}</p>

                <p><strong>Código:</strong> ${item.codigo}</p>

                <p><strong>Marca:</strong> ${item.marca}</p>

                <p><strong>Categoria:</strong> ${item.categoria}</p>

                <p><strong>Acabamento:</strong> ${item.acabamento}</p>

                <p><strong>Referência:</strong> ${item.referencia}</p>

                <p><strong>Base:</strong> ${item.base}</p>
                
                <div class="btn-box">
                  <button id="removebtn" class="removebtn" onclick="remover('${item.codigo}')">REMOVER</button>
                  <button id="consumirbtn" class="removebtn" onclick="consumirEstoque('${item.codigo}')">CONSUMIR</button>
                </div>  
            </div>

            `;
                
            
        })
    }
    catch(erro){
       console.log(erro); 
    }


}

async function remover(codigo){

    try{
        
        const resposta = await fetch(
            `http://127.0.0.1:4000/itens/${codigo}`,
            {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json"
                },

                
            }
        );

        console.log(`Item ${codigo} removido com sucesso!`);

        renderizarItems();
        
    }
    catch(erro){
        console.log(erro);
    }
}

async function consumirEstoque(codigo){

   try{ 
    
    const resposta = await fetch(
        `http://127.0.0.1:4000/itens/${codigo}/reduzir`,

        {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },

            
        }
    );
      
    const estoque = await resposta.json();

    if(estoque.quantidade <= 0){
        await remover(codigo);
        console.log(`quantidade de item menor que 0, item de codigo ${codigo} Removido!!`);
    };
  }
  catch(erro){
    console.log(erro);
  }
}  


    async function getvalues(){

        const marca = document.getElementById("marcafilter").value;
        const unidade = document.getElementById("baseunidadeFilter").value;
        const categoria = document.getElementById("categoriaFilter").value;
    
        const params = new URLSearchParams();
    
        if(marca){
            params.append("marca", marca);
        }
    
        if(unidade){
            params.append("unidade", unidade);
        }
    
        if(categoria){
            params.append("categoria", categoria);
        }
    
       let url;
        
        if(!params.toString()){
             url = `http://127.0.0.1:4000/itens/`;
            
        }
        else{
             url = `http://127.0.0.1:4000/itens/filtro?${params}`;
            
        }
        console.log(url);

        const resposta = await fetch(url);
        
        const itens = await resposta.json();

        console.log(itens);
        
        
        const boxshow = document.getElementById("show-box");

        boxshow.innerHTML = `
           <div class="filter-btn">
              <h2>Filtrar por:</h2> 
              <select id="marcafilter">
                  <option value="">Todas as marcas</option>
               
                  <option value="SHERWIN-WILLIAMS">SHERWIN-WILLIAMS</option>
                  <option value="KILLING">KILLING</option>
                  <option value="SUVINIL">SUVINIL</option>
                  <option value="CIACOLLOR">CIACOLLOR</option>
                  <option value="RENNER">RENNER</option>
                  <option value="CORAL">CORAL</option>
                  <option value="QUALYVINIL">QUALYVINIL</option>
              </select>

              <select id="baseunidadeFilter">
                  <option value="">Todas</option>   

                  <option value="GL">GL</option>
                  <option value="BD">BD</option>
                  <option value="LT">LT</option>
              </select>

              <select id="categoriaFilter">
                  <option value="">Todas</option>  
                  
                  <option value="ACRILICO">ACRILICO</option>
                  <option value="ESMALTE">ESMALTE</option>
                  <option value="CIMENTO QUEIMADO">CIMENTO QUEIMADO</option>
                  <option value="EPOXI B'AGUA">EPOXI B'AGUA</option>
                  <option value="EPOXI B'SOLVENTE">EPOXI B'SOLVENTE</option>
              </select>

              <button id="filterbutton" class="removebtn" type="button" onclick="getvalues()">FILTRAR</button>
              <button id="allbutton" class="removebtn" type="button" onclick="renderizarItems()">TUDO</button>


           </div>
        `;

        itens.forEach(item =>{

            boxshow.innerHTML += `
            
              <div class="card-item">
                <h3>${item.nome}</h3>

                <p><strong>Quantidade:</strong> ${item.quantidade}</p>

                <p><strong>Unidade:</strong> ${item.unidade}</p>

                <p><strong>Código:</strong> ${item.codigo}</p>

                <p><strong>Marca:</strong> ${item.marca}</p>

                <p><strong>Categoria:</strong> ${item.categoria}</p>

                <p><strong>Acabamento:</strong> ${item.acabamento}</p>

                <p><strong>Referência:</strong> ${item.referencia}</p>

                <p><strong>Base:</strong> ${item.base}</p>
                
                <div class="btn-box">
                  <button id="removebtn" class="removebtn" onclick="remover('${item.codigo}')">REMOVER</button>
                  <button id="consumirbtn" class="removebtn" onclick="consumirEstoque('${item.codigo}')">CONSUMIR</button>
                </div>  
            </div>

            `;
                
            
        })

    
    }



