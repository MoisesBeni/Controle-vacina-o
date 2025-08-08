const API = 'http://localhost:3000';

function mostrarAba(aba) {
  document.querySelectorAll('.aba-ativa, .d-none').forEach(div => {
    div.classList.add('d-none');
    div.classList.remove('aba-ativa');
  });
  document.getElementById(aba).classList.remove('d-none');
  document.getElementById(aba).classList.add('aba-ativa');
}


document.getElementById('formPessoa').addEventListener('submit', async (e) => {
  e.preventDefault();
  const nome = document.getElementById('nomePessoa').value;
  const data_nascimento = document.getElementById('nascimentoPessoa').value;

  const resposta = await fetch(`${API}/pessoas`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nome, data_nascimento })
  });

  const dados = await resposta.json();
  if (resposta.ok) {
    alert('Pessoa cadastrada com sucesso!');
    document.getElementById('formPessoa').reset();
    carregarPessoas();
  } else {
    alert('Erro ao cadastrar pessoa.');
    console.error(dados);
  }
});


async function carregarPessoas() {
  const resposta = await fetch(`${API}/pessoas`);
  const pessoas = await resposta.json();

  const lista = document.getElementById('listaPessoas');
  lista.innerHTML = '';
  pessoas.forEach(p => {
    const li = document.createElement('li');
    li.className = 'list-group-item';
    li.textContent = `${p.nome} - Nasc.: ${new Date(p.data_nascimento).toLocaleDateString()}`;
    lista.appendChild(li);
  });
}

carregarPessoas();


document.getElementById('formVacina').addEventListener('submit', async (e) => {
  e.preventDefault();
  const nome = document.getElementById('nomeVacina').value;
  const dose = document.getElementById('doseVacina').value;
  const validade = document.getElementById('dataValidadeVacina').value || null;

  const resposta = await fetch(`${API}/vacinas`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nome, dose, validade })
  });

  const dados = await resposta.json();
  if (resposta.ok) {
    alert('Vacina cadastrada com sucesso!');
    document.getElementById('formVacina').reset();
    carregarVacinas();
  } else {
    alert('Erro ao cadastrar vacina.');
    console.error(dados);
  }
});


async function carregarVacinas() {
  const resposta = await fetch(`${API}/vacinas`);
  const vacinas = await resposta.json();

  const lista = document.getElementById('listaVacinas');
  lista.innerHTML = '';
  vacinas.forEach(v => {
    const li = document.createElement('li');
    li.className = 'list-group-item';
    li.textContent = `${v.nome} - ${v.dose}` + (v.validade ? ` (Validade: ${new Date(v.validade).toLocaleDateString()})` : '');
    lista.appendChild(li);
  });
}

carregarVacinas();

async function carregarSelectPessoas() {
  const resposta = await fetch(`${API}/pessoas`);
  const pessoas = await resposta.json();

  const select = document.getElementById('selectPessoa');
  select.innerHTML = '<option value="">Selecione a pessoa</option>';
  pessoas.forEach(p => {
    const opt = document.createElement('option');
    opt.value = p.id;
    opt.textContent = `${p.nome} - ${new Date(p.data_nascimento).toLocaleDateString()}`;
    select.appendChild(opt);
  });
}


async function carregarSelectVacinas() {
  const resposta = await fetch(`${API}/vacinas`);
  const vacinas = await resposta.json();

  const select = document.getElementById('selectVacina');
  select.innerHTML = '<option value="">Selecione a vacina</option>';
  vacinas.forEach(v => {
    const opt = document.createElement('option');
    opt.value = v.id;
    opt.textContent = `${v.nome} - ${v.dose}`;
    select.appendChild(opt);
  });
}


document.getElementById('formVacinacao').addEventListener('submit', async (e) => {
  e.preventDefault();
  const id_pessoa = document.getElementById('selectPessoa').value;
  const id_vacina = document.getElementById('selectVacina').value;
  const data_aplicacao = document.getElementById('dataAplicacao').value;

  const resposta = await fetch(`${API}/vacinacoes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id_pessoa, id_vacina, data_aplicacao })
  });

  const dados = await resposta.json();
  if (resposta.ok) {
    alert('Vacinação registrada com sucesso!');
    document.getElementById('formVacinacao').reset();
    carregarVacinacoes();
  } else {
    alert('Erro ao registrar vacinação.');
    console.error(dados);
  }
});

async function carregarVacinacoes() {
  const resposta = await fetch(`${API}/vacinacoes`);
  const vacinacoes = await resposta.json();

  const lista = document.getElementById('listaVacinacoes');
  lista.innerHTML = '';
  vacinacoes.forEach(v => {
    const dataReforco = new Date(dataAplicacao);
  dataReforco.setDate(dataReforco.getDate() + 30);
    const li = document.createElement('li');
    li.className = 'list-group-item';
    li.textContent = `${v.nome_pessoa} tomou ${v.nome_vacina} (${v.dose}) em ${new Date(v.data_aplicacao).toLocaleDateString()}`;
    lista.appendChild(li);
  });
}


document.querySelector('a.nav-link[href="#"]').addEventListener('click', () => {
  carregarSelectPessoas();
  carregarSelectVacinas();
  carregarVacinacoes();
});
