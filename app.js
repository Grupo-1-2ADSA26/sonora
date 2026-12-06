    var ambiente_processo = 'producao';
    // let ambiente_processo = 'desenvolvimento';

    const ambiente_processo = process.env.AMBIENTE_PROCESSO || 'producao';

    let caminho_env = ambiente_processo === 'producao' ? '.env' : '.env.dev';
    

    if (ambiente_processo !== 'producao') {
        const caminho_env = '.env';
        require('dotenv').config({ path: caminho_env });
    }
    // Acima, temos o uso do operador ternário para definir o caminho do arquivo .env
    // A sintaxe do operador ternário é: condição ? valor_se_verdadeiro : valor_se_falso

    require("dotenv").config({ path: caminho_env });

    let express = require("express");
    let cors = require("cors");
    let path = require("path");
    let PORTA_APP = process.env.APP_PORT;
    let HOST_APP = process.env.APP_HOST;

    let app = express();

    let indexRouter = require("./src/routes/index");

    // do nosso projeto
    // Importação dos ficheiros de rotas
    let empresaRouter = require("./src/routes/empresa/empresa");
    let funcionarioRouter = require("./src/routes/funcionario/funcionario");
    let suporteRouter = require("./src/routes/suporte/suporte");
    let eventoRouter = require("./src/routes/evento/evento");
    let aprovadosRouter = require("./src/routes/aprovados/aprovados");
    let artistaRouter = require("./src/routes/artista/artista");
    let analiseRouter = require("./src/routes/analise/analise");
    let notificacaoRouter = require("./src/routes/notificacao/notificacao");
    let dashboardFuncionarioRouter = require("./src/routes/dashboardFuncionario/dashboardFuncionario.js");
    let preferenciaRouter = require("./src/routes/preferencia/preferencia");
    
    const springRouter = require("./src/routes/spring/spring");
    const monitoramentoRouter = require("./src/routes/spring/monitoramento");


    var notificacaoController = require("./src/controllers/notificacao/notificacaoController");

    notificacaoController.enviarEventosProximos();

    setInterval(function() {
        notificacaoController.enviarEventosProximos();
    }, 24 * 60 * 60 * 1000);

    app.use(express.json());
    app.use(express.urlencoded({ extended: false }));
    app.use(express.static(path.join(__dirname, "public")));


    app.use(cors());

    app.get("/api/health", (req, res) => {
    res.status(200).json({
        status: "UP",
        servico: "NODE_JS"
    });
});

    app.use("/", indexRouter);

    // do nosso projeto
    // Definição dos caminhos das rotas
    app.use("/empresa", empresaRouter);
    app.use("/funcionario", funcionarioRouter);
    app.use("/suporte", suporteRouter);
    app.use("/evento", eventoRouter);
    app.use("/aprovados", aprovadosRouter);
    app.use("/artista", artistaRouter);
    app.use("/analise", analiseRouter);    
    app.use("/notificacao", notificacaoRouter);
    app.use("/dashboardFuncionario", dashboardFuncionarioRouter);
    app.use("/preferencia", preferenciaRouter);
    app.use("/spring", springRouter);
    app.use("/api/monitoramento", monitoramentoRouter);


    app.listen(PORTA_APP, HOST_APP, function () {
        console.log(`
        ##   ##  ######   #####             ####       ##     ######     ##              ##  ##    ####    ######  
        ##   ##  ##       ##  ##            ## ##     ####      ##      ####             ##  ##     ##         ##  
        ##   ##  ##       ##  ##            ##  ##   ##  ##     ##     ##  ##            ##  ##     ##        ##   
        ## # ##  ####     #####    ######   ##  ##   ######     ##     ######   ######   ##  ##     ##       ##    
        #######  ##       ##  ##            ##  ##   ##  ##     ##     ##  ##            ##  ##     ##      ##     
        ### ###  ##       ##  ##            ## ##    ##  ##     ##     ##  ##             ####      ##     ##      
        ##   ##  ######   #####             ####     ##  ##     ##     ##  ##              ##      ####    ######  
        \n\n\n                                                                                                 
        Servidor do seu site já está rodando! Acesse o caminho a seguir para visualizar .: http://${HOST_APP}:${PORTA_APP} :. \n\n
        Você está rodando sua aplicação em ambiente de .:${process.env.AMBIENTE_PROCESSO}:. \n\n
        \tSe .:desenvolvimento:. você está se conectando ao banco local. \n
        \tSe .:producao:. você está se conectando ao banco remoto. \n\n
        \t\tPara alterar o ambiente, comente ou descomente as linhas 1 ou 2 no arquivo 'app.js'\n\n`);
    });