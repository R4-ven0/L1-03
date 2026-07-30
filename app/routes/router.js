const express = require("express");
const router = express.Router();
const { body, validationResult } = require("express-validator");

router.get("/", (req, res) => {
    res.render("pages/index", {
        listaErros: null,
        retorno: null,
        valores: {
            salario: ""
        }
    });
});

router.post("/salario",

    body("salario")
        .isFloat({ min: 0 })
        .withMessage("Digite um salário válido."),

    (req, res) => {

        const erros = validationResult(req);

        if (erros.isEmpty()) {

            let salario = parseFloat(req.body.salario);

            let percentual;

            if (salario <= 1400) {
                percentual = 20;
            } else if (salario <= 4500) {
                percentual = 15;
            } else if (salario <= 10000) {
                percentual = 10;
            } else {
                percentual = 5;
            }

            let aumento = salario * (percentual / 100);
            let novoSalario = salario + aumento;

            res.render("pages/index", {
                listaErros: null,
                retorno: {
                    salario,
                    percentual,
                    aumento,
                    novoSalario
                },
                valores: {
                    salario: req.body.salario
                }
            });

        } else {

            res.render("pages/index", {
                listaErros: erros,
                retorno: null,
                valores: {
                    salario: req.body.salario
                }
            });

        }

    });

module.exports = router;