"use client"

import { useState, useEffect } from "react"
import {
  Dumbbell,
  Apple,
  Flame,
  Target,
  Check,
  X,
  ArrowRight,
  Trophy,
  RotateCcw,
} from "lucide-react"

import { AppShell } from "@/components/app-shell"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { supabase } from "@/lib/supabase"

// ============================================================
// TYPES
// ============================================================

interface Questao {
  id: number
  materia: string
  enunciado: string
  alternativas: string[]
  respostaCorreta: number
}

type Nivel = "facil" | "intermediario" | "nerd"

interface ModuloSimulado {
  id: string
  titulo: string
  descricao: string
  icone: any
  corBotao: string
  niveis: {
    facil: Questao[]
    intermediario: Questao[]
    nerd: Questao[]
  }
}

// ============================================================
// BANCO DE QUESTÕES
// 3 TESTES × 3 NÍVEIS × 10 QUESTÕES = 90 QUESTÕES
// ============================================================

const modulosFisiculturismo: ModuloSimulado[] = [
  // ==========================================================
  // 01 — TREINO & PROGRESSÃO
  // ==========================================================

  {
    id: "treino",
    titulo: "TREINO & PROGRESSÃO",
    descricao:
      "Progressão de carga, 6–8 reps, repetições válidas, low volume e eficiência.",
    icone: Dumbbell,
    corBotao:
      "bg-red-600 hover:bg-red-700 shadow-[0_0_20px_rgba(220,38,38,0.3)]",

    niveis: {
      // ------------------------------------------------------
      // FÁCIL — 10
      // ------------------------------------------------------

      facil: [
        {
          id: 1,
          materia: "Progressão",
          enunciado:
            "Um praticante faz supino com 80 kg para 6 repetições válidas. Na sessão seguinte consegue 8 repetições com boa técnica. Dentro de uma faixa de 6–8 reps, qual é a progressão mais lógica?",
          alternativas: [
            "Reduzir a carga para 60 kg",
            "Manter 80 kg indefinidamente",
            "Aumentar a carga e voltar para próximo de 6 reps",
            "Aumentar todas as séries do treino",
            "Parar de treinar peito",
          ],
          respostaCorreta: 2,
        },
        {
          id: 2,
          materia: "Repetições válidas",
          enunciado:
            "O que torna uma repetição mais útil para avaliar progressão?",
          alternativas: [
            "Ser realizada o mais rápido possível",
            "Ter amplitude e técnica adequadas",
            "Usar qualquer carga independentemente da execução",
            "Ser feita com impulso",
            "Ter duração mínima",
          ],
          respostaCorreta: 1,
        },
        {
          id: 3,
          materia: "Intensidade",
          enunciado:
            "Uma série realizada próxima da falha significa que:",
          alternativas: [
            "A série foi fácil",
            "Ainda havia muitas repetições disponíveis",
            "Poucas repetições adicionais seriam possíveis com boa execução",
            "A carga era necessariamente 100% do 1RM",
            "A pessoa treinou por várias horas",
          ],
          respostaCorreta: 2,
        },
        {
          id: 4,
          materia: "Low Volume",
          enunciado:
            "O conceito de low volume prioriza principalmente:",
          alternativas: [
            "Máximo número possível de séries",
            "Poucas séries com alto estímulo e execução eficiente",
            "Treinos obrigatoriamente longos",
            "Eliminar progressão de carga",
            "Treinar todos os músculos diariamente",
          ],
          respostaCorreta: 1,
        },
        {
          id: 5,
          materia: "RIR",
          enunciado:
            "Se um praticante termina uma série acreditando que conseguiria fazer mais 2 repetições boas, isso corresponde aproximadamente a:",
          alternativas: [
            "RIR 0",
            "RIR 1",
            "RIR 2",
            "RIR 5",
            "RIR 10",
          ],
          respostaCorreta: 2,
        },
        {
          id: 6,
          materia: "6–8 reps",
          enunciado:
            "Dentro de uma estratégia baseada em 6–8 repetições, atingir 8 reps com boa técnica geralmente indica que:",
          alternativas: [
            "A carga pode ser considerada para progressão",
            "É obrigatório reduzir a carga",
            "O exercício deixou de funcionar",
            "É necessário dobrar as séries",
            "É necessário trocar o exercício",
          ],
          respostaCorreta: 0,
        },
        {
          id: 7,
          materia: "Execução",
          enunciado:
            "Por que uma repetição com amplitude muito reduzida pode atrapalhar a avaliação da progressão?",
          alternativas: [
            "Porque sempre gasta menos calorias",
            "Porque pode alterar a dificuldade e o estímulo do movimento",
            "Porque aumenta automaticamente o volume",
            "Porque elimina o uso dos músculos",
            "Porque impede qualquer adaptação",
          ],
          respostaCorreta: 1,
        },
        {
          id: 8,
          materia: "Volume",
          enunciado:
            "Se uma pessoa aumenta continuamente o número de séries, mas sua recuperação piora, uma possibilidade é:",
          alternativas: [
            "Volume excessivo para sua capacidade de recuperação",
            "Falta obrigatória de exercícios",
            "Carga sempre insuficiente",
            "Necessidade de treinar todos os dias",
            "Ausência total de estímulo",
          ],
          respostaCorreta: 0,
        },
        {
          id: 9,
          materia: "Intensidade",
          enunciado:
            "Em uma abordagem de alta intensidade, o objetivo de uma série efetiva é principalmente:",
          alternativas: [
            "Passar o máximo de tempo na academia",
            "Gerar estímulo suficiente com esforço elevado",
            "Evitar esforço próximo da falha",
            "Fazer dezenas de séries",
            "Diminuir progressivamente a carga",
          ],
          respostaCorreta: 1,
        },
        {
          id: 10,
          materia: "Eficiência",
          enunciado:
            "Qual estratégia melhor representa um treino eficiente?",
          alternativas: [
            "Adicionar exercícios continuamente",
            "Manter o treino focado e progredir nos movimentos relevantes",
            "Treinar até ficar várias horas na academia",
            "Evitar registrar cargas",
            "Trocar exercícios toda sessão",
          ],
          respostaCorreta: 1,
        },
      ],

      // ------------------------------------------------------
      // INTERMEDIÁRIO — 10
      // ------------------------------------------------------

      intermediario: [
        {
          id: 1,
          materia: "Progressão dupla",
          enunciado:
            "Um atleta utiliza 100 kg no supino com meta de 6–8 reps. Ele consegue 8 reps com técnica consistente. Qual decisão é mais coerente?",
          alternativas: [
            "Aumentar a carga e trabalhar novamente próximo de 6 reps",
            "Reduzir a carga em 30%",
            "Adicionar 10 séries",
            "Eliminar o exercício",
            "Aumentar o descanso para 30 minutos",
          ],
          respostaCorreta: 0,
        },
        {
          id: 2,
          materia: "Progressão",
          enunciado:
            "Um atleta passa de 80 kg × 6 reps para 80 kg × 8 reps. Na sessão seguinte sobe para 82,5 kg e faz 6 reps. O que ocorreu?",
          alternativas: [
            "Falha na progressão",
            "Progressão de carga mantendo a faixa de repetições",
            "Redução da intensidade",
            "Aumento obrigatório do volume",
            "Deload automático",
          ],
          respostaCorreta: 1,
        },
        {
          id: 3,
          materia: "Repetições válidas",
          enunciado:
            "Um atleta realiza 8 reps, mas as últimas 3 possuem amplitude muito reduzida e perda de controle. Qual é o principal problema?",
          alternativas: [
            "O peso passa a ser irrelevante",
            "A comparação entre sessões fica menos confiável",
            "O exercício se torna aeróbico",
            "O RIR vira automaticamente 10",
            "A série deixa de produzir qualquer estímulo",
          ],
          respostaCorreta: 1,
        },
        {
          id: 4,
          materia: "RIR",
          enunciado:
            "Um atleta termina uma série de 8 reps com aproximadamente 1 repetição adicional possível. Comparado com RIR 4, isso representa:",
          alternativas: [
            "Menor proximidade da falha",
            "Maior proximidade da falha",
            "Menor intensidade percebida",
            "Menor esforço muscular obrigatoriamente",
            "Menor recrutamento necessariamente",
          ],
          respostaCorreta: 1,
        },
        {
          id: 5,
          materia: "Low Volume",
          enunciado:
            "Por que uma abordagem low volume exige atenção à qualidade das séries?",
          alternativas: [
            "Porque há menos séries disponíveis para produzir o estímulo da sessão",
            "Porque baixa intensidade é obrigatória",
            "Porque a carga nunca pode ser aumentada",
            "Porque o descanso deve ser eliminado",
            "Porque todos os exercícios devem ir à falha",
          ],
          respostaCorreta: 0,
        },
        {
          id: 6,
          materia: "Dorian Yates",
          enunciado:
            "Na filosofia de alta intensidade associada ao treinamento de Dorian Yates, qual princípio é especialmente importante?",
          alternativas: [
            "Quantidade máxima de séries",
            "Séries de trabalho muito intensas e foco em progressão",
            "Evitar esforço elevado",
            "Treinar cada exercício durante horas",
            "Usar somente cargas leves",
          ],
          respostaCorreta: 1,
        },
        {
          id: 7,
          materia: "Tempo",
          enunciado:
            "Um treino possui poucas séries efetivas, mas cada série exige alta concentração, descanso adequado e esforço elevado. O tempo total de academia pode ser:",
          alternativas: [
            "Necessariamente superior a 3 horas",
            "Necessariamente inferior a 10 minutos",
            "Relativamente curto mesmo com alta intensidade",
            "Independente da quantidade de descanso",
            "Sempre igual a um treino de alto volume",
          ],
          respostaCorreta: 2,
        },
        {
          id: 8,
          materia: "Falha",
          enunciado:
            "Falha técnica significa aproximadamente:",
          alternativas: [
            "Continuar até perder completamente a consciência",
            "Chegar ao ponto em que outra repetição correta não é possível",
            "Parar na primeira sensação de esforço",
            "Usar necessariamente uma carga máxima",
            "Fazer repetições infinitas",
          ],
          respostaCorreta: 1,
        },
        {
          id: 9,
          materia: "Recuperação",
          enunciado:
            "Se a performance de um exercício cai repetidamente entre sessões e a recuperação está ruim, qual variável deve ser investigada?",
          alternativas: [
            "Capacidade de recuperação e volume atual",
            "Cor da academia",
            "Número de músicas",
            "Marca da barra",
            "Quantidade de exercícios para panturrilha",
          ],
          respostaCorreta: 0,
        },
        {
          id: 10,
          materia: "6–8 reps",
          enunciado:
            "Para uma série de 6–8 reps ser uma boa referência de progressão, o mais importante é:",
          alternativas: [
            "Somente o peso na barra",
            "Carga, reps, técnica e proximidade da falha serem comparáveis",
            "Treinar em horários diferentes",
            "Aumentar a carga toda sessão",
            "Evitar registrar o RIR",
          ],
          respostaCorreta: 1,
        },
      ],

      // ------------------------------------------------------
      // NERD EXTREMO — 10
      // ------------------------------------------------------

      nerd: [
        {
          id: 1,
          materia: "Progressão",
          enunciado:
            "Um atleta faz 100 kg × 8 com RIR 2. Na sessão seguinte faz 102,5 kg × 7 com RIR 1 e técnica equivalente. Qual interpretação é mais adequada?",
          alternativas: [
            "A carga aumentou e a série permaneceu dentro da faixa, mas o esforço também mudou",
            "O atleta necessariamente perdeu força",
            "102,5 kg é uma regressão porque foram feitas menos reps",
            "RIR não influencia a comparação",
            "A sessão anterior foi inválida",
          ],
          respostaCorreta: 0,
        },
        {
          id: 2,
          materia: "Repetições válidas",
          enunciado:
            "Dois treinos registram 8 reps com a mesma carga. No primeiro todas possuem amplitude e controle consistentes. No segundo as últimas quatro são parciais. Qual registro é mais útil para avaliar progressão?",
          alternativas: [
            "O segundo",
            "O primeiro",
            "Ambos são sempre idênticos",
            "O segundo porque aumenta automaticamente o estímulo",
            "Nenhum",
          ],
          respostaCorreta: 1,
        },
        {
          id: 3,
          materia: "Análise",
          enunciado:
            "Um atleta aumenta carga, mas simultaneamente reduz amplitude e controle para manter o número de reps. Qual é o risco?",
          alternativas: [
            "Confundir aumento da carga externa com aumento equivalente do desempenho no mesmo padrão",
            "Achar que o volume aumentou quando diminuiu",
            "Considerar que RIR não existe",
            "Reduzir automaticamente o peso corporal",
            "Transformar hipertrofia em cardio",
          ],
          respostaCorreta: 0,
        },
        {
          id: 4,
          materia: "Low Volume",
          enunciado:
            "Um atleta faz apenas uma série de trabalho por exercício, mas adiciona dezenas de exercícios. Qual conclusão é mais precisa?",
          alternativas: [
            "O treino necessariamente é low volume",
            "Uma série por exercício não garante baixo volume total",
            "O treino necessariamente possui alto volume por série",
            "Volume não depende de séries",
            "O número de exercícios não importa",
          ],
          respostaCorreta: 1,
        },
        {
          id: 5,
          materia: "Intensidade × volume",
          enunciado:
            "Um praticante aumenta de 6 para 18 séries semanais para um músculo, mas carga e reps efetivas permanecem estagnadas e a recuperação piora. Qual hipótese merece investigação?",
          alternativas: [
            "Mais volume sempre resolve estagnação",
            "O aumento de volume pode ter ultrapassado a capacidade de recuperação",
            "O treino ficou automaticamente mais eficiente",
            "A intensidade não possui relação com performance",
            "A única solução é adicionar mais séries",
          ],
          respostaCorreta: 1,
        },
        {
          id: 6,
          materia: "Dorian Yates",
          enunciado:
            "Na lógica de alta intensidade associada a Dorian Yates, qual interpretação melhor representa o low volume?",
          alternativas: [
            "Pouco volume significa pouco esforço",
            "Reduzir séries pode permitir concentrar recursos de recuperação em séries muito exigentes",
            "Toda série deve ser feita sem técnica",
            "Mais exercícios sempre superam maior intensidade",
            "Tempo na academia é o principal indicador",
          ],
          respostaCorreta: 1,
        },
        {
          id: 7,
          materia: "Eficiência",
          enunciado:
            "Dois atletas produzem desempenho semelhante. O atleta A realiza 8 séries e o B realiza 3 séries, ambas próximas da falha. O que NÃO pode ser concluído apenas com esses dados?",
          alternativas: [
            "A realizou mais séries",
            "B utilizou menos séries",
            "B necessariamente terá mais hipertrofia",
            "Ambos treinaram próximo da falha",
            "O número de séries foi diferente",
          ],
          respostaCorreta: 2,
        },
        {
          id: 8,
          materia: "RIR",
          enunciado:
            "Um atleta registra 8 reps @RIR 0 e depois 8 reps @RIR 3 com a mesma carga. Por que comparar apenas o número de reps pode ser enganoso?",
          alternativas: [
            "Porque a carga deixou de existir",
            "Porque o esforço relativo foi diferente",
            "Porque RIR só serve para cardio",
            "Porque 8 reps nunca são comparáveis",
            "Porque RIR mede apenas descanso",
          ],
          respostaCorreta: 1,
        },
        {
          id: 9,
          materia: "Tempo",
          enunciado:
            "Um treino de 45 minutos com poucas séries extremamente exigentes pode ser coerente com alta intensidade porque:",
          alternativas: [
            "Duração da sessão, sozinha, não determina o estímulo",
            "Treinos longos nunca funcionam",
            "Treinos curtos sempre produzem mais hipertrofia",
            "Descanso não possui importância",
            "Volume é irrelevante",
          ],
          respostaCorreta: 0,
        },
        {
          id: 10,
          materia: "Sistema",
          enunciado:
            "Qual conjunto fornece a melhor visão para analisar progressão em um exercício de 6–8 reps?",
          alternativas: [
            "Somente peso corporal",
            "Carga + reps + técnica + RIR + recuperação",
            "Somente duração do treino",
            "Somente quantidade de exercícios",
            "Somente peso utilizado",
          ],
          respostaCorreta: 1,
        },
      ],
    },
  },

  // ==========================================================
  // 02 — DIETA & MACRONUTRIENTES
  // ==========================================================

  {
    id: "dieta",
    titulo: "DIETA & MACRONUTRIENTES",
    descricao:
      "Contagem de macros, calorias, proteína, carboidratos, gordura e cutting.",
    icone: Apple,
    corBotao:
      "bg-emerald-600 hover:bg-emerald-700 shadow-[0_0_20px_rgba(5,150,105,0.3)]",

    niveis: {
      // FÁCIL
      facil: [
        {
          id: 1,
          materia: "Proteína",
          enunciado: "Quantas kcal aproximadamente existem em 1 g de proteína?",
          alternativas: ["4 kcal", "7 kcal", "9 kcal", "2 kcal", "12 kcal"],
          respostaCorreta: 0,
        },
        {
          id: 2,
          materia: "Carboidrato",
          enunciado:
            "Quantas kcal aproximadamente existem em 1 g de carboidrato?",
          alternativas: ["1 kcal", "4 kcal", "7 kcal", "9 kcal", "12 kcal"],
          respostaCorreta: 1,
        },
        {
          id: 3,
          materia: "Gordura",
          enunciado: "Quantas kcal aproximadamente existem em 1 g de gordura?",
          alternativas: ["2 kcal", "4 kcal", "5 kcal", "7 kcal", "9 kcal"],
          respostaCorreta: 4,
        },
        {
          id: 4,
          materia: "Macros",
          enunciado:
            "Qual conjunto representa os três macronutrientes energéticos principais?",
          alternativas: [
            "Proteína, carboidrato e gordura",
            "Água, sódio e cálcio",
            "Creatina, cafeína e taurina",
            "Vitaminas, minerais e água",
            "Fibra, água e sódio",
          ],
          respostaCorreta: 0,
        },
        {
          id: 5,
          materia: "Cutting",
          enunciado: "O objetivo central de um cutting é:",
          alternativas: [
            "Aumentar gordura corporal",
            "Reduzir gordura corporal preservando o máximo possível de massa muscular",
            "Eliminar todos os carboidratos",
            "Parar completamente de treinar",
            "Aumentar calorias indefinidamente",
          ],
          respostaCorreta: 1,
        },
        {
          id: 6,
          materia: "Proteína",
          enunciado:
            "Em um cutting, manter ingestão adequada de proteína é especialmente importante para:",
          alternativas: [
            "Preservação da massa muscular",
            "Eliminar a necessidade de treino",
            "Aumentar automaticamente a gordura",
            "Impedir qualquer perda de peso",
            "Substituir todos os carboidratos",
          ],
          respostaCorreta: 0,
        },
        {
          id: 7,
          materia: "Calorias",
          enunciado:
            "Se uma pessoa consome mais calorias do que gasta ao longo do tempo, a tendência energética é:",
          alternativas: [
            "Déficit",
            "Superávit",
            "Zero absoluto",
            "Jejum",
            "Catabolismo obrigatório",
          ],
          respostaCorreta: 1,
        },
        {
          id: 8,
          materia: "Calorias",
          enunciado:
            "Se uma pessoa consome 100 g de proteína, aproximadamente quantas kcal vêm da proteína?",
          alternativas: [
            "100 kcal",
            "200 kcal",
            "300 kcal",
            "400 kcal",
            "900 kcal",
          ],
          respostaCorreta: 3,
        },
        {
          id: 9,
          materia: "Macros",
          enunciado:
            "Qual macronutriente possui maior densidade energética por grama?",
          alternativas: [
            "Proteína",
            "Carboidrato",
            "Gordura",
            "Água",
            "Minerais",
          ],
          respostaCorreta: 2,
        },
        {
          id: 10,
          materia: "Cutting",
          enunciado:
            "Para iniciar um cutting, normalmente é necessário criar:",
          alternativas: [
            "Superávit calórico",
            "Déficit energético",
            "Apenas aumento de proteína",
            "Apenas aumento de gordura",
            "Zero carboidrato obrigatoriamente",
          ],
          respostaCorreta: 1,
        },
      ],

      // INTERMEDIÁRIO
      intermediario: [
        {
          id: 1,
          materia: "Cálculo",
          enunciado:
            "Uma dieta possui 180 g de proteína. Aproximadamente quantas kcal vêm da proteína?",
          alternativas: [
            "360 kcal",
            "540 kcal",
            "720 kcal",
            "900 kcal",
            "1620 kcal",
          ],
          respostaCorreta: 2,
        },
        {
          id: 2,
          materia: "Cálculo",
          enunciado:
            "Uma pessoa consome 250 g de carboidratos. Aproximadamente quantas kcal vêm dos carboidratos?",
          alternativas: [
            "500 kcal",
            "750 kcal",
            "1000 kcal",
            "1250 kcal",
            "2250 kcal",
          ],
          respostaCorreta: 2,
        },
        {
          id: 3,
          materia: "Cálculo",
          enunciado:
            "Uma dieta possui 70 g de gordura. Aproximadamente quantas kcal vêm da gordura?",
          alternativas: [
            "280 kcal",
            "420 kcal",
            "560 kcal",
            "630 kcal",
            "700 kcal",
          ],
          respostaCorreta: 3,
        },
        {
          id: 4,
          materia: "Macros",
          enunciado:
            "Uma dieta contém 180 g de proteína, 250 g de carboidratos e 70 g de gordura. Qual é a estimativa calórica total?",
          alternativas: [
            "1980 kcal",
            "2250 kcal",
            "2470 kcal",
            "2650 kcal",
            "3000 kcal",
          ],
          respostaCorreta: 2,
        },
        {
          id: 5,
          materia: "Cutting",
          enunciado:
            "Uma pessoa está em cutting e o peso médio semanal permanece estável por várias semanas. Uma possibilidade é:",
          alternativas: [
            "O déficit energético real não estar mais presente",
            "O corpo ter parado de gastar energia",
            "Proteína ter virado gordura automaticamente",
            "Todo carboidrato ter deixado de ser utilizado",
            "O treino não possuir qualquer relação",
          ],
          respostaCorreta: 0,
        },
        {
          id: 6,
          materia: "Ajuste",
          enunciado:
            "Por que é mais útil observar a tendência do peso ao longo de semanas do que uma única pesagem durante um cutting?",
          alternativas: [
            "Porque o peso sofre variações diárias de água, glicogênio e conteúdo gastrointestinal",
            "Porque a balança nunca funciona",
            "Porque gordura muda completamente em 24 horas",
            "Porque peso não possui relação com energia",
            "Porque proteína altera a balança permanentemente",
          ],
          respostaCorreta: 0,
        },
        {
          id: 7,
          materia: "Proteína",
          enunciado:
            "Em uma dieta hipocalórica, uma ingestão adequada de proteína pode ajudar principalmente a:",
          alternativas: [
            "Preservar massa magra e aumentar saciedade",
            "Eliminar a necessidade de déficit",
            "Garantir perda exclusivamente de gordura",
            "Impedir qualquer adaptação",
            "Substituir completamente o treino",
          ],
          respostaCorreta: 0,
        },
        {
          id: 8,
          materia: "Distribuição",
          enunciado:
            "Um indivíduo precisa consumir 180 g de proteína por dia e divide em 4 refeições iguais. Quantos gramas por refeição?",
          alternativas: ["30 g", "40 g", "45 g", "60 g", "90 g"],
          respostaCorreta: 2,
        },
        {
          id: 9,
          materia: "Calorias",
          enunciado:
            "Se uma dieta tem 2200 kcal e o indivíduo passa a consumir 200 kcal a menos, qual será a nova ingestão?",
          alternativas: [
            "1800 kcal",
            "1900 kcal",
            "2000 kcal",
            "2100 kcal",
            "2400 kcal",
          ],
          respostaCorreta: 2,
        },
        {
          id: 10,
          materia: "Cutting",
          enunciado:
            "Qual estratégia é mais coerente ao tentar preservar performance durante um cutting?",
          alternativas: [
            "Eliminar todo carboidrato automaticamente",
            "Manter treino de resistência e organizar os macros de acordo com o objetivo",
            "Reduzir proteína para zero",
            "Parar de levantar cargas",
            "Aumentar o déficit indefinidamente",
          ],
          respostaCorreta: 1,
        },
      ],

      // NERD EXTREMO
      nerd: [
        {
          id: 1,
          materia: "Cálculo",
          enunciado:
            "Uma dieta possui 190 g de proteína, 230 g de carboidratos e 80 g de gordura. Qual é a estimativa energética total?",
          alternativas: [
            "2200 kcal",
            "2400 kcal",
            "2500 kcal",
            "2600 kcal",
            "2800 kcal",
          ],
          respostaCorreta: 3,
        },
        {
          id: 2,
          materia: "Cálculo",
          enunciado:
            "Um praticante consome 200 g de proteína, 300 g de carboidrato e 60 g de gordura. Qual é a distribuição aproximada de kcal?",
          alternativas: [
            "800 / 1200 / 540 kcal",
            "600 / 900 / 800 kcal",
            "800 / 900 / 540 kcal",
            "400 / 1200 / 540 kcal",
            "800 / 1200 / 240 kcal",
          ],
          respostaCorreta: 0,
        },
        {
          id: 3,
          materia: "Cutting",
          enunciado:
            "Um atleta inicia cutting com 2500 kcal. Após algumas semanas, o peso cai rapidamente e a performance começa a piorar. Qual variável merece atenção antes de reduzir ainda mais as calorias?",
          alternativas: [
            "Magnitude do déficit e recuperação",
            "Quantidade de água somente",
            "Número de músicas",
            "Cor dos alimentos",
            "Exercícios de antebraço",
          ],
          respostaCorreta: 0,
        },
        {
          id: 4,
          materia: "Ajuste de macros",
          enunciado:
            "Um atleta precisa reduzir 200 kcal da dieta usando carboidratos. Aproximadamente quantos gramas de carboidratos precisam ser retirados?",
          alternativas: ["25 g", "40 g", "50 g", "75 g", "100 g"],
          respostaCorreta: 2,
        },
        {
          id: 5,
          materia: "Gordura",
          enunciado:
            "Para reduzir aproximadamente 180 kcal utilizando apenas gordura, quantos gramas devem ser reduzidos?",
          alternativas: ["10 g", "15 g", "20 g", "30 g", "45 g"],
          respostaCorreta: 2,
        },
        {
          id: 6,
          materia: "Macros",
          enunciado:
            "Um indivíduo consome 160 g de proteína, 220 g de carboidratos e 70 g de gordura. Qual é a estimativa energética?",
          alternativas: [
            "1800 kcal",
            "2070 kcal",
            "2250 kcal",
            "2400 kcal",
            "2600 kcal",
          ],
          respostaCorreta: 1,
        },
        {
          id: 7,
          materia: "Cutting",
          enunciado:
            "Um praticante perdeu peso durante quatro semanas, mas a força nos principais exercícios permanece relativamente estável. Qual interpretação é mais adequada?",
          alternativas: [
            "A manutenção da performance é um dado potencialmente positivo, embora não prove sozinha a preservação muscular",
            "Isso prova que 100% do peso perdido foi gordura",
            "Isso prova que nenhum músculo foi perdido",
            "Força não possui relação com treinamento",
            "O déficit não existe",
          ],
          respostaCorreta: 0,
        },
        {
          id: 8,
          materia: "Energia",
          enunciado:
            "Um indivíduo consome 2400 kcal e seu gasto médio é estimado em 2700 kcal. Qual é o déficit energético teórico diário?",
          alternativas: [
            "100 kcal",
            "200 kcal",
            "300 kcal",
            "400 kcal",
            "500 kcal",
          ],
          respostaCorreta: 2,
        },
        {
          id: 9,
          materia: "Macros",
          enunciado:
            "Se 200 kcal precisam ser adicionadas usando exclusivamente carboidratos, aproximadamente quantos gramas devem ser adicionados?",
          alternativas: ["25 g", "40 g", "50 g", "75 g", "100 g"],
          respostaCorreta: 2,
        },
        {
          id: 10,
          materia: "Sistema",
          enunciado:
            "Ao analisar um cutting de forma técnica, qual conjunto fornece mais informação do que simplesmente olhar o peso de um único dia?",
          alternativas: [
            "Peso médio semanal + performance + ingestão + evolução corporal",
            "Somente o peso de segunda-feira",
            "Somente calorias de um dia",
            "Somente quantidade de proteína",
            "Somente duração do treino",
          ],
          respostaCorreta: 0,
        },
      ],
    },
  },

  // ==========================================================
  // 03 — INTENSIDADE & LOW VOLUME
  // ==========================================================

  {
    id: "intensidade",
    titulo: "INTENSIDADE & LOW VOLUME",
    descricao:
      "Alta intensidade, falha, RIR/RPE, Dorian Yates, low volume e eficiência.",
    icone: Flame,
    corBotao:
      "bg-purple-600 hover:bg-purple-700 shadow-[0_0_20px_rgba(147,51,234,0.3)]",

    niveis: {
      // FÁCIL
      facil: [
        {
          id: 1,
          materia: "Intensidade",
          enunciado:
            "Em musculação, uma série de alta intensidade geralmente significa:",
          alternativas: [
            "Série realizada com alto grau de esforço",
            "Série feita sem esforço",
            "Treino obrigatoriamente longo",
            "Uso exclusivo de máquinas",
            "Ausência de progressão",
          ],
          respostaCorreta: 0,
        },
        {
          id: 2,
          materia: "Falha",
          enunciado: "Falha muscular significa aproximadamente:",
          alternativas: [
            "Primeira repetição difícil",
            "Impossibilidade de realizar outra repetição com execução adequada",
            "Ausência de fadiga",
            "Fim do treino automaticamente",
            "Carga máxima absoluta",
          ],
          respostaCorreta: 1,
        },
        {
          id: 3,
          materia: "RIR",
          enunciado: "RIR significa:",
          alternativas: [
            "Repetições em reserva",
            "Resistência interna rápida",
            "Rotação interna repetida",
            "Recuperação instantânea",
            "Resistência isométrica real",
          ],
          respostaCorreta: 0,
        },
        {
          id: 4,
          materia: "Low Volume",
          enunciado: "Low volume significa principalmente:",
          alternativas: [
            "Poucas séries em relação a uma abordagem de maior volume",
            "Treinar sem intensidade",
            "Nunca treinar próximo da falha",
            "Usar apenas cargas leves",
            "Não fazer progressão",
          ],
          respostaCorreta: 0,
        },
        {
          id: 5,
          materia: "Tempo",
          enunciado:
            "Passar mais tempo na academia significa necessariamente produzir mais hipertrofia?",
          alternativas: [
            "Sim, sempre",
            "Não, duração da sessão sozinha não determina o estímulo",
            "Somente se houver cardio",
            "Somente acima de 2 horas",
            "Sim, desde que haja suor",
          ],
          respostaCorreta: 1,
        },
        {
          id: 6,
          materia: "Intensidade",
          enunciado: "Qual série está mais próxima da falha?",
          alternativas: [
            "RIR 5",
            "RIR 4",
            "RIR 3",
            "RIR 1",
            "RIR 6",
          ],
          respostaCorreta: 3,
        },
        {
          id: 7,
          materia: "Esforço",
          enunciado: "Uma série RIR 0 é geralmente interpretada como:",
          alternativas: [
            "Muito distante da falha",
            "Próxima ou na falha técnica",
            "Aquecimento",
            "Descanso",
            "Cardio leve",
          ],
          respostaCorreta: 1,
        },
        {
          id: 8,
          materia: "Eficiência",
          enunciado:
            "Em uma estratégia de low volume, cada série de trabalho tende a receber:",
          alternativas: [
            "Menos atenção",
            "Maior importância individual",
            "Menos carga obrigatoriamente",
            "Nenhuma progressão",
            "Menor esforço",
          ],
          respostaCorreta: 1,
        },
        {
          id: 9,
          materia: "Progressão",
          enunciado: "Uma forma simples de medir progresso é acompanhar:",
          alternativas: [
            "Carga e repetições com técnica consistente",
            "Somente tempo de academia",
            "Somente suor",
            "Somente peso corporal",
            "Somente número de exercícios",
          ],
          respostaCorreta: 0,
        },
        {
          id: 10,
          materia: "Treino",
          enunciado: "Uma sessão curta pode ser produtiva se:",
          alternativas: [
            "Não houver esforço",
            "As séries relevantes forem bem executadas e suficientemente estimulantes",
            "Houver dezenas de exercícios",
            "O atleta não descansar",
            "A carga for sempre mínima",
          ],
          respostaCorreta: 1,
        },
      ],

      // INTERMEDIÁRIO
      intermediario: [
        {
          id: 1,
          materia: "RIR",
          enunciado: "Qual série representa maior intensidade relativa?",
          alternativas: [
            "10 reps @RIR 5",
            "10 reps @RIR 4",
            "10 reps @RIR 3",
            "10 reps @RIR 1",
            "10 reps @RIR 6",
          ],
          respostaCorreta: 3,
        },
        {
          id: 2,
          materia: "Low Volume",
          enunciado:
            "Por que um sistema low volume pode utilizar maior intensidade de esforço?",
          alternativas: [
            "Porque menos séries podem permitir concentrar mais esforço nas séries realizadas",
            "Porque volume não possui função",
            "Porque toda série deve ser longa",
            "Porque a carga não importa",
            "Porque recuperação deixa de existir",
          ],
          respostaCorreta: 0,
        },
        {
          id: 3,
          materia: "Falha",
          enunciado:
            "Um praticante chega à falha em todas as séries de todos os exercícios e começa a apresentar queda de performance. Qual variável deve ser considerada?",
          alternativas: [
            "Recuperação e custo de fadiga do treino",
            "Adicionar ainda mais séries",
            "Aumentar obrigatoriamente a frequência",
            "Eliminar o descanso",
            "Treinar duas vezes por dia",
          ],
          respostaCorreta: 0,
        },
        {
          id: 4,
          materia: "Tempo",
          enunciado:
            "Um treino de 50 minutos possui 5 séries de trabalho altamente exigentes e descanso adequado. Qual conclusão é mais correta?",
          alternativas: [
            "É impossível ser intenso por durar menos de uma hora",
            "A duração não impede que as séries tenham alta intensidade",
            "O treino necessariamente possui volume alto",
            "O treino não pode gerar hipertrofia",
            "O tempo determina diretamente a hipertrofia",
          ],
          respostaCorreta: 1,
        },
        {
          id: 5,
          materia: "Dorian Yates",
          enunciado:
            "A filosofia de treinamento de alta intensidade popularizada por Dorian Yates ficou especialmente associada a:",
          alternativas: [
            "Alto volume com dezenas de séries por músculo",
            "Poucas séries de trabalho muito intensas e progressão",
            "Treinos exclusivamente aeróbicos",
            "Ausência de sobrecarga progressiva",
            "Treinos sem descanso",
          ],
          respostaCorreta: 1,
        },
        {
          id: 6,
          materia: "Repetições",
          enunciado:
            "Por que uma repetição muito distante da falha pode ser menos relevante em uma estratégia de alta intensidade?",
          alternativas: [
            "Porque possui menor esforço relativo",
            "Porque toda repetição distante da falha é inútil",
            "Porque não existe tensão muscular",
            "Porque a carga desaparece",
            "Porque o exercício vira cardio",
          ],
          respostaCorreta: 0,
        },
        {
          id: 7,
          materia: "Progressão",
          enunciado:
            "Se a carga sobe e as repetições permanecem dentro da faixa planejada, isso pode representar:",
          alternativas: [
            "Progressão de desempenho",
            "Regressão automática",
            "Ausência de estímulo",
            "Redução de intensidade",
            "Aumento obrigatório de volume",
          ],
          respostaCorreta: 0,
        },
        {
          id: 8,
          materia: "Volume",
          enunciado: "Qual situação representa maior volume?",
          alternativas: [
            "3 séries por semana",
            "5 séries por semana",
            "8 séries por semana",
            "15 séries por semana",
            "1 série por semana",
          ],
          respostaCorreta: 3,
        },
        {
          id: 9,
          materia: "Recuperação",
          enunciado:
            "Se a intensidade do esforço aumenta muito, uma possível consequência é:",
          alternativas: [
            "Maior demanda de recuperação",
            "Necessidade zero de descanso",
            "Ausência de fadiga",
            "Impossibilidade de progressão",
            "Redução automática do peso corporal",
          ],
          respostaCorreta: 0,
        },
        {
          id: 10,
          materia: "Eficiência",
          enunciado:
            "Qual é uma boa métrica prática para avaliar se um treino está funcionando ao longo do tempo?",
          alternativas: [
            "Aumento consistente de performance mantendo técnica e recuperação aceitáveis",
            "Quantidade de horas na academia",
            "Quantidade de suor",
            "Número de selfies",
            "Quantidade absoluta de exercícios",
          ],
          respostaCorreta: 0,
        },
      ],

      // NERD EXTREMO
      nerd: [
        {
          id: 1,
          materia: "Sistema",
          enunciado:
            "Um atleta utiliza low volume, mas suas séries estão consistentemente em RIR 4–5. Qual problema existe ao interpretar esse programa como alta intensidade?",
          alternativas: [
            "Poucas séries não significam necessariamente alto estímulo por série",
            "RIR 4 sempre equivale à falha",
            "Low volume exige RIR 10",
            "Volume e intensidade são exatamente a mesma variável",
            "A carga deixa de importar",
          ],
          respostaCorreta: 0,
        },
        {
          id: 2,
          materia: "Análise",
          enunciado:
            "Atleta A realiza 4 séries a RIR 0. Atleta B realiza 8 séries a RIR 3. Qual conclusão é mais responsável?",
          alternativas: [
            "A necessariamente terá o dobro da hipertrofia",
            "B necessariamente terá o dobro da hipertrofia",
            "Não é possível determinar o resultado apenas usando essas duas variáveis",
            "RIR não possui importância",
            "Volume não existe",
          ],
          respostaCorreta: 2,
        },
        {
          id: 3,
          materia: "Intensidade",
          enunciado:
            "Um atleta aumenta a carga de 100 para 105 kg, mas passa de RIR 2 para RIR 5 e reduz a amplitude. Qual conclusão é mais adequada?",
          alternativas: [
            "Apenas observar a carga pode superestimar a progressão",
            "A progressão foi comprovadamente perfeita",
            "RIR e técnica não importam",
            "105 kg sempre é melhor que 100 kg",
            "Amplitude não influencia a análise",
          ],
          respostaCorreta: 0,
        },
        {
          id: 4,
          materia: "Tempo",
          enunciado:
            "Dois treinos possuem o mesmo número de séries efetivas. O treino A dura 40 minutos e o B dura 100 minutos. O que isso demonstra?",
          alternativas: [
            "B necessariamente gera mais hipertrofia",
            "A necessariamente gera mais hipertrofia",
            "Duração total não determina sozinha o estímulo",
            "A sessão mais longa possui necessariamente maior intensidade",
            "O treino curto não pode ser produtivo",
          ],
          respostaCorreta: 2,
        },
        {
          id: 5,
          materia: "Dorian Yates",
          enunciado:
            "Na lógica de uma abordagem de alta intensidade e baixo volume, por que adicionar séries indiscriminadamente pode ser contraproducente?",
          alternativas: [
            "Porque séries adicionais podem aumentar fadiga mais rapidamente do que aumentam o estímulo útil",
            "Porque qualquer série adicional destrói músculo",
            "Porque volume é sempre inútil",
            "Porque o treino deve ter apenas uma série total",
            "Porque recuperação não possui relação com volume",
          ],
          respostaCorreta: 0,
        },
        {
          id: 6,
          materia: "RIR",
          enunciado:
            "Um atleta faz 8 reps com RIR 0 e 9 reps com RIR 3 usando a mesma carga. Qual informação adicional é importante antes de declarar progresso?",
          alternativas: [
            "Técnica, amplitude, velocidade e consistência",
            "Somente duração da academia",
            "Somente peso corporal",
            "Cor da anilha",
            "Quantidade de água da academia",
          ],
          respostaCorreta: 0,
        },
        {
          id: 7,
          materia: "Progressão",
          enunciado:
            "Em uma estratégia de 6–8 reps, um atleta faz 8 reps com RIR 1. Na sessão seguinte aumenta a carga e consegue 6 reps com RIR 1. Qual interpretação é mais coerente?",
          alternativas: [
            "Houve progressão de carga mantendo proximidade de esforço semelhante",
            "A sessão foi necessariamente pior",
            "Fazer menos reps sempre significa perder força",
            "A carga deveria obrigatoriamente diminuir",
            "Não houve nenhuma mudança",
          ],
          respostaCorreta: 0,
        },
        {
          id: 8,
          materia: "Low Volume",
          enunciado:
            "Um programa reduz séries de 12 para 6 por músculo, mas mantém séries próximas da falha, melhora a execução e aumenta progressivamente as cargas. Qual variável demonstra melhor que o treino continua produtivo?",
          alternativas: [
            "Progressão de performance ao longo do tempo",
            "Tempo gasto na academia",
            "Quantidade de séries isoladamente",
            "Quantidade de suor",
            "Número de exercícios diferentes",
          ],
          respostaCorreta: 0,
        },
        {
          id: 9,
          materia: "Fadiga",
          enunciado:
            "Um atleta mantém o volume baixo, mas todas as séries são levadas ao limite e a performance cai por várias semanas. Qual hipótese merece consideração?",
          alternativas: [
            "A intensidade de esforço pode estar gerando custo de fadiga incompatível com a recuperação",
            "É necessário obrigatoriamente dobrar o volume",
            "A falha nunca gera fadiga",
            "Low volume elimina a necessidade de recuperação",
            "A única variável relevante é o número de exercícios",
          ],
          respostaCorreta: 0,
        },
        {
          id: 10,
          materia: "Otimização",
          enunciado:
            "Se o objetivo é maximizar eficiência de treino, qual sistema de acompanhamento é mais robusto?",
          alternativas: [
            "Carga + reps + RIR + técnica + volume + recuperação + evolução",
            "Somente horas na academia",
            "Somente peso corporal",
            "Somente número de séries",
            "Somente sensação de pump",
          ],
          respostaCorreta: 0,
        },
      ],
    },
  },
]

// ============================================================
// CONFIGURAÇÃO DOS NÍVEIS
// ============================================================

const niveisConfig = {
  facil: {
    nome: "FÁCIL",
    descricao: "Fundamentos e conceitos",
    cor: "border-emerald-500/40 bg-emerald-500/10 text-emerald-400",
  },
  intermediario: {
    nome: "INTERMEDIÁRIO",
    descricao: "Aplicação e tomada de decisão",
    cor: "border-yellow-500/40 bg-yellow-500/10 text-yellow-400",
  },
  nerd: {
    nome: "NERD EXTREMO",
    descricao: "Análise, lógica e otimização",
    cor: "border-red-500/40 bg-red-500/10 text-red-400",
  },
}

// ============================================================
// PAGE
// ============================================================

export default function FisiculturismoHubPage() {
  const [userId, setUserId] = useState<string | null>(null)

  const [telaAtiva, setTelaAtiva] = useState<
    "HUB" | "NIVEIS" | "QUEST" | "RESULTADO"
  >("HUB")

  const [moduloAtivo, setModuloAtivo] =
    useState<ModuloSimulado | null>(null)

  const [nivelAtivo, setNivelAtivo] = useState<Nivel | null>(null)

  const [indiceQuestao, setIndiceQuestao] = useState(0)

  const [alternativaSelecionada, setAlternativaSelecionada] =
    useState<number | null>(null)

  const [respondido, setRespondido] = useState(false)

  const [xpGanhoNaSessao, setXpGanhoNaSessao] = useState(0)
  const [xpTotal, setXpTotal] = useState(0)

  const [stats, setStats] = useState({
    acertos: 0,
    erros: 0,
  })

  // ==========================================================
  // CARREGAR XP
  // ==========================================================

  useEffect(() => {
    async function carregarXP() {
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (user) {
        setUserId(user.id)

        const { data } = await supabase
          .from("quest_history")
          .select("xp_ganho")
          .eq("user_id", user.id)

        if (data && data.length > 0) {
          const total = data.reduce(
            (acc, item) => acc + (item.xp_ganho || 0),
            0
          )

          setXpTotal(total)
        }
      }
    }

    carregarXP()
  }, [])

  // ==========================================================
  // ABRIR MÓDULO
  // ==========================================================

  const abrirNiveis = (modulo: ModuloSimulado) => {
    setModuloAtivo(modulo)
    setTelaAtiva("NIVEIS")
  }

  // ==========================================================
  // INICIAR SIMULADO
  // ==========================================================

  const iniciarSimulado = (nivel: Nivel) => {
    if (!moduloAtivo) return

    setNivelAtivo(nivel)
    setIndiceQuestao(0)
    setAlternativaSelecionada(null)
    setRespondido(false)
    setXpGanhoNaSessao(0)

    setStats({
      acertos: 0,
      erros: 0,
    })

    setTelaAtiva("QUEST")
  }

  // ==========================================================
  // QUESTÕES ATUAIS
  // ==========================================================

  const questoesAtuais =
    moduloAtivo && nivelAtivo
      ? moduloAtivo.niveis[nivelAtivo]
      : []

  const questaoAtual = questoesAtuais[indiceQuestao]

  // ==========================================================
  // VALIDAR RESPOSTA
  // ==========================================================

  const validarResposta = () => {
    if (
      alternativaSelecionada === null ||
      !questaoAtual
    ) {
      return
    }

    const acertou =
      alternativaSelecionada === questaoAtual.respostaCorreta

    setStats((prev) => ({
      acertos: acertou ? prev.acertos + 1 : prev.acertos,
      erros: acertou ? prev.erros : prev.erros + 1,
    }))

    if (acertou) {
      setXpGanhoNaSessao((prev) => prev + 50)
      setXpTotal((prev) => prev + 50)
    }

    setRespondido(true)
  }

  // ==========================================================
  // PRÓXIMA QUESTÃO
  // ==========================================================

  const proximaQuestao = async () => {
    if (!moduloAtivo || !nivelAtivo || !questaoAtual) return

    const acertou =
      alternativaSelecionada === questaoAtual.respostaCorreta

    const novosAcertos = stats.acertos + (acertou ? 1 : 0)
    const novosErros = stats.erros + (acertou ? 0 : 1)

    if (indiceQuestao < questoesAtuais.length - 1) {
      setIndiceQuestao((prev) => prev + 1)
      setAlternativaSelecionada(null)
      setRespondido(false)
      return
    }

    setStats({
      acertos: novosAcertos,
      erros: novosErros,
    })

    setTelaAtiva("RESULTADO")

    if (userId) {
      await supabase.from("quest_history").insert([
        {
          user_id: userId,
          modulo_id: `fisio_simulado_${moduloAtivo.id}_${nivelAtivo}`,
          acertos: novosAcertos,
          erros: novosErros,
          xp_ganho: xpGanhoNaSessao,
        },
      ])
    }
  }

  // ==========================================================
  // VOLTAR HUB
  // ==========================================================

  const voltarHub = () => {
    setModuloAtivo(null)
    setNivelAtivo(null)
    setTelaAtiva("HUB")
  }

  // ==========================================================
  // VOLTAR PARA NÍVEIS
  // ==========================================================

  const voltarNiveis = () => {
    setNivelAtivo(null)
    setTelaAtiva("NIVEIS")
  }

  // ==========================================================
  // RENDER
  // ==========================================================

  return (
    <AppShell
      title="fisiculturismo-simulado.exe"
      description="SIMULADOS TÉCNICOS :: Treino, Dieta & Intensidade"
    >
      <div className="space-y-6 max-w-5xl mx-auto pb-12 font-mono">

        {/* ====================================================
            HUB
        ==================================================== */}

        {telaAtiva === "HUB" && (
          <div className="space-y-6">

            <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">

              <div className="bg-zinc-950 border border-white/10 rounded-2xl p-4 text-center">
                <span className="text-[10px] text-zinc-500 uppercase font-bold block mb-1">
                  Nível Geral
                </span>

                <div className="text-2xl font-black text-white">
                  LVL {Math.floor(xpTotal / 1000) + 1}
                </div>
              </div>

              <div className="bg-zinc-950 border border-white/10 rounded-2xl p-4 text-center">
                <span className="text-[10px] text-zinc-500 uppercase font-bold block mb-1">
                  XP Total
                </span>

                <div className="text-2xl font-black text-red-500">
                  {xpTotal} XP
                </div>
              </div>

            </div>

            <div className="grid md:grid-cols-3 gap-6 pt-4">

              {modulosFisiculturismo.map((modulo) => (
                <div
                  key={modulo.id}
                  className="bg-zinc-950 border border-white/10 hover:border-red-500/50 rounded-2xl p-6 flex flex-col justify-between shadow-xl"
                >

                  <div className="space-y-4 mb-6">

                    <div className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-500">
                      <modulo.icone className="w-6 h-6" />
                    </div>

                    <div>
                      <h3 className="text-base font-black text-white uppercase tracking-wider">
                        {modulo.titulo}
                      </h3>

                      <p className="text-xs text-zinc-400 mt-1">
                        {modulo.descricao}
                      </p>
                    </div>

                    <div className="flex gap-2 flex-wrap">

                      <span className="text-[9px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-1 rounded">
                        10 FÁCEIS
                      </span>

                      <span className="text-[9px] font-bold bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 px-2 py-1 rounded">
                        10 MÉDIAS
                      </span>

                      <span className="text-[9px] font-bold bg-red-500/10 text-red-400 border border-red-500/20 px-2 py-1 rounded">
                        10 NERD
                      </span>

                    </div>

                    <span className="inline-block text-[10px] font-bold bg-zinc-900 text-zinc-400 px-2.5 py-1 rounded">
                      30 QUESTÕES
                    </span>

                  </div>

                  <Button
                    onClick={() => abrirNiveis(modulo)}
                    className={`w-full text-white font-bold h-11 text-xs uppercase tracking-widest ${modulo.corBotao}`}
                  >
                    ESCOLHER NÍVEL
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>

                </div>
              ))}

            </div>
          </div>
        )}

        {/* ====================================================
            SELEÇÃO DE NÍVEL
        ==================================================== */}

        {telaAtiva === "NIVEIS" && moduloAtivo && (
          <div className="space-y-6 max-w-3xl mx-auto">

            <div className="flex items-center justify-between">

              <div>
                <span className="text-[10px] text-zinc-500 uppercase">
                  Módulo selecionado
                </span>

                <h1 className="text-2xl font-black text-white uppercase">
                  {moduloAtivo.titulo}
                </h1>
              </div>

              <Button
                variant="outline"
                onClick={voltarHub}
                className="border-white/10 bg-black/40 text-zinc-400"
              >
                VOLTAR
              </Button>

            </div>

            <div className="grid gap-4">

              {(Object.keys(niveisConfig) as Nivel[]).map((nivel) => {
                const config = niveisConfig[nivel]

                return (
                  <button
                    key={nivel}
                    onClick={() => iniciarSimulado(nivel)}
                    className={`w-full text-left p-6 rounded-2xl border transition-all hover:scale-[1.01] ${config.cor}`}
                  >

                    <div className="flex items-center justify-between">

                      <div>
                        <div className="text-xl font-black">
                          {config.nome}
                        </div>

                        <div className="text-xs opacity-70 mt-1">
                          {config.descricao}
                        </div>
                      </div>

                      <div className="text-right">
                        <div className="text-2xl font-black">
                          10
                        </div>

                        <div className="text-[9px] uppercase opacity-60">
                          QUESTÕES
                        </div>
                      </div>

                    </div>

                  </button>
                )
              })}

            </div>

            <div className="text-center text-xs text-zinc-600">
              10 questões × 3 níveis = 30 questões neste módulo
            </div>

          </div>
        )}

        {/* ====================================================
            QUESTÃO
        ==================================================== */}

        {telaAtiva === "QUEST" &&
          moduloAtivo &&
          nivelAtivo &&
          questaoAtual && (
            <div className="space-y-6 max-w-3xl mx-auto">

              <div className="flex items-center justify-between bg-black/60 border border-white/10 rounded-xl p-4 text-xs font-bold uppercase tracking-wider">

                <div className="flex items-center gap-2">

                  <Target className="w-4 h-4 text-red-500" />

                  <span className="text-zinc-400">
                    Questão:
                  </span>

                  <span className="text-white">
                    {indiceQuestao + 1} / {questoesAtuais.length}
                  </span>

                </div>

                <div className="flex gap-4">

                  <span className="text-emerald-400">
                    Acertos: {stats.acertos}
                  </span>

                  <span className="text-red-400">
                    Erros: {stats.erros}
                  </span>

                </div>

              </div>

              <div className="flex items-center justify-between">

                <span
                  className={`text-[10px] font-black px-3 py-1.5 rounded border uppercase ${
                    niveisConfig[nivelAtivo].cor
                  }`}
                >
                  {niveisConfig[nivelAtivo].nome}
                </span>

                <span className="text-[10px] text-zinc-600 uppercase">
                  {moduloAtivo.titulo}
                </span>

              </div>

              <Card className="border-white/10 bg-zinc-950/90 text-white shadow-2xl">

                <CardContent className="p-6 space-y-6">

                  <div className="space-y-3">

                    <span className="inline-block bg-zinc-900 text-red-400 text-[10px] font-black px-2.5 py-1 rounded border border-white/5 uppercase tracking-widest">
                      {questaoAtual.materia}
                    </span>

                    <p className="text-base md:text-lg leading-relaxed text-zinc-200 font-sans">
                      {questaoAtual.enunciado}
                    </p>

                  </div>

                  <div className="space-y-3">

                    {questaoAtual.alternativas.map((alt, idx) => {

                      let btnStyle =
                        "border-white/10 bg-black/40 text-zinc-300 hover:border-red-500/50 hover:bg-zinc-900"

                      if (respondido) {

                        if (
                          idx === questaoAtual.respostaCorreta
                        ) {
                          btnStyle =
                            "border-emerald-500 bg-emerald-500/10 text-emerald-400"
                        } else if (
                          idx === alternativaSelecionada
                        ) {
                          btnStyle =
                            "border-red-500 bg-red-500/10 text-red-400 opacity-50"
                        } else {
                          btnStyle =
                            "border-white/5 bg-black/20 text-zinc-600 opacity-30"
                        }

                      } else if (
                        idx === alternativaSelecionada
                      ) {
                        btnStyle =
                          "border-red-500 bg-red-950/30 text-red-400 shadow-[0_0_15px_rgba(220,38,38,0.2)]"
                      }

                      return (
                        <button
                          key={idx}
                          disabled={respondido}
                          onClick={() =>
                            setAlternativaSelecionada(idx)
                          }
                          className={`w-full text-left p-4 rounded-xl border transition-all text-sm font-sans ${btnStyle}`}
                        >

                          <span className="font-mono font-bold mr-3 opacity-50">
                            {String.fromCharCode(65 + idx)}.
                          </span>

                          {alt}

                        </button>
                      )
                    })}

                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between">

                    {!respondido ? (

                      <Button
                        disabled={
                          alternativaSelecionada === null
                        }
                        onClick={validarResposta}
                        className="w-full bg-red-600 hover:bg-red-700 text-white font-bold h-12 uppercase"
                      >
                        RESPONDER
                      </Button>

                    ) : (

                      <>

                        <div className="flex items-center gap-3 font-bold">

                          {alternativaSelecionada ===
                          questaoAtual.respostaCorreta ? (

                            <div className="flex items-center gap-2 text-emerald-400 bg-emerald-500/10 px-4 py-2 rounded-lg border border-emerald-500/20">
                              <Check className="w-5 h-5" />
                              ACERTOU (+50 XP)
                            </div>

                          ) : (

                            <div className="flex items-center gap-2 text-red-400 bg-red-500/10 px-4 py-2 rounded-lg border border-red-500/20">
                              <X className="w-5 h-5" />
                              ERROU
                            </div>

                          )}

                        </div>

                        <Button
                          onClick={proximaQuestao}
                          className="bg-white hover:bg-zinc-200 text-black font-bold h-12 uppercase px-6"
                        >
                          {indiceQuestao <
                          questoesAtuais.length - 1
                            ? "PRÓXIMA"
                            : "FINALIZAR"}

                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>

                      </>

                    )}

                  </div>

                </CardContent>

              </Card>

            </div>
          )}

        {/* ====================================================
            RESULTADO
        ==================================================== */}

        {telaAtiva === "RESULTADO" &&
          moduloAtivo &&
          nivelAtivo && (
            <div className="space-y-6 max-w-3xl mx-auto">

              <Card className="border-red-500/30 bg-zinc-950/90 text-white shadow-2xl relative overflow-hidden">

                <CardContent className="p-8 relative z-10 text-center space-y-6">

                  <Trophy className="w-16 h-16 text-yellow-500 mx-auto animate-bounce" />

                  <div>

                    <h1 className="text-3xl font-black text-white uppercase">
                      Simulado Finalizado!
                    </h1>

                    <p className="text-red-400 font-bold uppercase tracking-widest text-sm mt-1">
                      +{xpGanhoNaSessao} XP
                    </p>

                    <p className="text-zinc-500 text-xs uppercase mt-2">
                      {moduloAtivo.titulo} —{" "}
                      {niveisConfig[nivelAtivo].nome}
                    </p>

                  </div>

                  <div className="grid grid-cols-3 gap-4 text-center">

                    <div className="bg-black/50 border border-white/5 rounded-xl p-4">

                      <span className="text-[10px] text-zinc-500 uppercase font-bold block">
                        Aproveitamento
                      </span>

                      <span className="text-2xl font-black text-white">
                        {Math.round(
                          (stats.acertos /
                            questoesAtuais.length) *
                            100
                        )}
                        %
                      </span>

                    </div>

                    <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-xl p-4">

                      <span className="text-[10px] text-emerald-500 uppercase font-bold block">
                        Acertos
                      </span>

                      <span className="text-2xl font-black text-emerald-400">
                        {stats.acertos}
                      </span>

                    </div>

                    <div className="bg-red-500/5 border border-red-500/20 rounded-xl p-4">

                      <span className="text-[10px] text-zinc-500 uppercase font-bold block">
                        Erros
                      </span>

                      <span className="text-2xl font-black text-red-400">
                        {stats.erros}
                      </span>

                    </div>

                  </div>

                  <div className="pt-4 flex gap-4">

                    <Button
                      variant="outline"
                      onClick={voltarNiveis}
                      className="w-full border-white/10 bg-black/40 text-zinc-400 h-12 uppercase text-xs"
                    >
                      ESCOLHER OUTRO NÍVEL
                    </Button>

                    <Button
                      onClick={() =>
                        iniciarSimulado(nivelAtivo)
                      }
                      className="w-full bg-red-600 hover:bg-red-700 text-white font-bold h-12 uppercase text-xs"
                    >
                      <RotateCcw className="w-4 h-4 mr-2" />
                      REPETIR
                    </Button>

                  </div>

                  <Button
                    onClick={voltarHub}
                    variant="ghost"
                    className="text-zinc-500 hover:text-white text-xs"
                  >
                    VOLTAR AO HUB
                  </Button>

                </CardContent>

              </Card>

            </div>
          )}

      </div>
    </AppShell>
  )
}