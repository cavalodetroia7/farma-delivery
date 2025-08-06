
import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectItem } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";

export default function FarmaDelivery() {
  const [pagamento, setPagamento] = useState("site");
  const [precisaTroco, setPrecisaTroco] = useState(false);
  const [carrinho, setCarrinho] = useState([]);
  const [produtoSelecionado, setProdutoSelecionado] = useState(null);
  const [usuario, setUsuario] = useState({ email: "", senha: "" });
  const [logado, setLogado] = useState(false);

  const produtos = [
    { nome: "Paracetamol", preco: 19.99 },
    { nome: "Dipirona", preco: 14.99 },
    { nome: "Ibuprofeno", preco: 22.5 },
  ];

  const adicionarAoCarrinho = (produto) => {
    setCarrinho([...carrinho, produto]);
  };

  const realizarLogin = () => {
    if (usuario.email && usuario.senha) setLogado(true);
  };

  return (
    <div className="p-4 space-y-8">
      {!logado && (
        <section className="space-y-4">
          <h2 className="text-2xl font-bold">Login</h2>
          <Input placeholder="Email" onChange={(e) => setUsuario({ ...usuario, email: e.target.value })} />
          <Input type="password" placeholder="Senha" onChange={(e) => setUsuario({ ...usuario, senha: e.target.value })} />
          <Button onClick={realizarLogin}>Entrar</Button>
        </section>
      )}

      {logado && (
        <>
          <section className="space-y-4">
            <h1 className="text-3xl font-bold">Farma Delivery</h1>
            <h2 className="text-xl font-semibold">Medicamentos em Destaque</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {produtos.map((med) => (
                <Card key={med.nome}>
                  <CardContent className="p-4">
                    <h3 className="text-lg font-medium">{med.nome}</h3>
                    <p>R$ {med.preco.toFixed(2)}</p>
                    <Button className="mt-2 w-full" onClick={() => adicionarAoCarrinho(med)}>Adicionar ao Carrinho</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div>
              <h2 className="text-xl font-semibold">Encontre por Condição</h2>
              <Input placeholder="Ex: Dor de cabeça, Gripe..." />
            </div>
            <div className="space-y-2">
              <h2 className="text-xl font-semibold">Envie sua Receita</h2>
              <Input type="file" accept="image/*,application/pdf" />
              <Button>Enviar Receita</Button>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold">Carrinho</h2>
            {carrinho.length === 0 ? (
              <p>Seu carrinho está vazio.</p>
            ) : (
              <ul className="list-disc pl-5">
                {carrinho.map((item, index) => (
                  <li key={index}>{item.nome} - R$ {item.preco.toFixed(2)}</li>
                ))}
              </ul>
            )}
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold">Acompanhe sua Entrega</h2>
            <Input placeholder="Digite o código do pedido" />
            <Button>Rastrear</Button>
            <p>Status: <Badge className="bg-green-500 text-white">Em Rota</Badge></p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold">Catálogo de Produtos</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Select>
                <SelectItem value="analgesicos">Analgésicos</SelectItem>
                <SelectItem value="antibioticos">Antibióticos</SelectItem>
                <SelectItem value="antialergicos">Antialérgicos</SelectItem>
              </Select>
              <Select>
                <SelectItem value="com_receita">Com Receita</SelectItem>
                <SelectItem value="sem_receita">Sem Receita</SelectItem>
              </Select>
              <Select>
                <SelectItem value="ate_50">Até R$ 50</SelectItem>
                <SelectItem value="50_100">R$ 50 a R$ 100</SelectItem>
                <SelectItem value="mais_100">Mais de R$ 100</SelectItem>
              </Select>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold">Pagamento</h2>
            <div className="space-y-2">
              <label>Forma de pagamento:</label>
              <Select onValueChange={(val) => setPagamento(val)} defaultValue="site">
                <SelectItem value="site">Pagar no Site</SelectItem>
                <SelectItem value="entrega">Pagar na Entrega</SelectItem>
              </Select>
            </div>

            {pagamento === "site" && (
              <div className="space-y-2">
                <label>Opções de Pagamento Online:</label>
                <Checkbox>Pix</Checkbox>
                <Checkbox>Cartão de Crédito</Checkbox>
                <Checkbox>Cartão de Débito</Checkbox>
              </div>
            )}

            {pagamento === "entrega" && (
              <div className="space-y-2">
                <label>Opções de Pagamento na Entrega:</label>
                <Checkbox>Pix</Checkbox>
                <Checkbox>Cartão de Crédito</Checkbox>
                <Checkbox>Cartão de Débito</Checkbox>
                <Checkbox onCheckedChange={setPrecisaTroco}>Dinheiro</Checkbox>

                <div>
                  <label>Qual a bandeira do cartão?</label>
                  <Input placeholder="Visa, MasterCard..." />
                </div>
                {precisaTroco && (
                  <div>
                    <label>Precisa de troco?</label>
                    <Input placeholder="Troco para quanto?" />
                  </div>
                )}
              </div>
            )}
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold">Atendimento Virtual</h2>
            <Textarea placeholder="Digite sua dúvida ou mensagem aqui..." />
            <Button>Enviar para Assistente Virtual</Button>
          </section>
        </>
      )}
    </div>
  );
}
