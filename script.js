// Dados Iniciais Fictícios
let voluntarios = [
  { id: 1, nome: 'Maria Alice Ferreira', cpf: '123.456.789-00', email: 'maria.alice@email.com', telefone: '(11) 98765-4321', area: 'Jurídica', formacao: 'Advogada', status: 'Ativo', dias: ['Seg', 'Qua'], horaInicio: '08:00', horaFim: '12:00', obs: 'Disponível aos sábados em chamadas de emergência.' },
  { id: 2, nome: 'Carlos Eduardo Souza', cpf: '098.765.432-11', email: 'carlos.edu@email.com', telefone: '(21) 97654-3210', area: 'Psicologia', formacao: 'Psicólogo Clínico', status: 'Ativo', dias: ['Ter', 'Qui', 'Sex'], horaInicio: '14:00', horaFim: '18:00', obs: 'Especialista em trauma.' },
  { id: 3, nome: 'Ana Paula Rocha', cpf: '111.222.333-44', email: 'ana.rocha@email.com', telefone: '(31) 99999-8888', area: 'Assistência Social', formacao: 'Assistente Social', status: 'Inativo', dias: ['Seg', 'Sex'], horaInicio: '09:00', horaFim: '15:00', obs: 'Licença maternidade.' },
  { id: 4, nome: 'Fernando Mendes', cpf: '444.555.666-77', email: 'fernando.mendes@email.com', telefone: '(41) 96543-2109', area: 'Saúde', formacao: 'Enfermeiro', status: 'Ativo', dias: ['Sáb', 'Dom'], horaInicio: '07:00', horaFim: '13:00', obs: 'Plantões aos finais de semana.' },
  { id: 5, nome: 'Luciana Silva', cpf: '888.777.666-55', email: 'luciana.silva@email.com', telefone: '(81) 91234-5678', area: 'Educação', formacao: 'Pedagoga', status: 'Ativo', dias: ['Seg', 'Ter', 'Qua'], horaInicio: '13:00', horaFim: '17:00', obs: 'Apoio escolar.' },
  { id: 6, nome: 'Roberto Alves', cpf: '222.333.444-55', email: 'roberto.alves@email.com', telefone: '(61) 99876-5432', area: 'Jurídica', formacao: 'Estudante de Direito', status: 'Ativo', dias: ['Qui', 'Sex'], horaInicio: '08:00', horaFim: '12:00', obs: '' },
  { id: 7, nome: 'Patrícia Gomes', cpf: '333.444.555-66', email: 'patricia.gomes@email.com', telefone: '(71) 98765-1234', area: 'Psicologia', formacao: 'Psicóloga Infantil', status: 'Ativo', dias: ['Seg', 'Qua'], horaInicio: '14:00', horaFim: '18:00', obs: 'Foco no acolhimento.' },
  { id: 8, nome: 'Marcos Oliveira', cpf: '555.666.777-88', email: 'marcos.oliveira@email.com', telefone: '(85) 91111-2222', area: 'Outra', formacao: 'Administrador', status: 'Inativo', dias: ['Ter', 'Qui'], horaInicio: '09:00', horaFim: '12:00', obs: 'Temporariamente afastado.' }
];

let voluntarioSendoEditadoId = null;
let voluntarioParaExcluirId = null;

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
  renderTabela();
});

// Funções de Tabela
function renderTabela() {
  const tbody = document.querySelector('#voluntarios-table tbody');
  tbody.innerHTML = '';

  voluntarios.forEach(v => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>
        <div class="user-cell">
          <div class="avatar">${getInitials(v.nome)}</div>
          <div class="user-info">
            <span class="user-name">${v.nome}</span>
            <span class="user-email">${v.email || '—'}</span>
          </div>
        </div>
      </td>
      <td>${v.cpf || '—'}</td>
      <td>
        <span class="badge ${getBadgeClassByArea(v.area)}">${v.area}</span>
      </td>
      <td>
        <div class="availability-pills">
          ${v.dias.map(d => `<span class="pill">${d}</span>`).join('')}
        </div>
      </td>
      <td>
        <span class="badge ${v.status === 'Ativo' ? 'badge-active' : 'badge-inactive'}">${v.status}</span>
      </td>
      <td>
        <div class="table-actions">
          <button class="action-btn" onclick="openProfile(${v.id})" title="Visualizar Perfil">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.522 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
          </button>
          <button class="action-btn" onclick="editProfile(${v.id})" title="Editar Voluntário">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path></svg>
          </button>
          <button class="action-btn danger" onclick="requestDelete(${v.id})" title="Excluir Voluntário">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
          </button>
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

// Utilitários de String e Layout
function getInitials(name) {
  if(!name) return '';
  const parts = name.trim().split(' ');
  if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function getBadgeClassByArea(area) {
  switch (area) {
    case 'Jurídica': return 'badge-juridica';
    case 'Psicologia': return 'badge-psicologia';
    case 'Saúde': return 'badge-saude';
    case 'Assistência Social': return 'badge-assistencia';
    case 'Educação': return 'badge-educacao';
    default: return 'badge-inactive';
  }
}

// Gerenciamento de Modais
function openModal(id) {
  document.getElementById(id).classList.add('active');
  if(id === 'modal-cadastro' && voluntarioSendoEditadoId === null) {
      document.getElementById('modal-cadastro-title').innerText = 'Novo voluntário';
      document.getElementById('form-cadastro').reset();
  }
}

function closeModal(id) {
  document.getElementById(id).classList.remove('active');
  if(id === 'modal-cadastro') {
      voluntarioSendoEditadoId = null; 
      document.getElementById('form-cadastro').reset();
  }
}

// Ações do Cadastro/Edição
function editProfile(id) {
  voluntarioSendoEditadoId = id;
  const v = voluntarios.find(x => x.id === id);
  if(!v) return;

  document.getElementById('modal-cadastro-title').innerText = 'Editar voluntário';
  
  document.getElementById('nome').value = v.nome;
  document.getElementById('cpf').value = v.cpf || '';
  document.getElementById('email').value = v.email || '';
  document.getElementById('telefone').value = v.telefone || '';
  document.getElementById('area-select').value = v.area;
  document.getElementById('formacao').value = v.formacao || '';
  document.getElementById('status-toggle').value = v.status;
  document.getElementById('obs').value = v.obs || '';
  document.getElementById('hora-inicio').value = v.horaInicio || '';
  document.getElementById('hora-fim').value = v.horaFim || '';

  // Limpar e preencher dias
  const checkboxes = document.querySelectorAll('input[name="dias"]');
  checkboxes.forEach(cb => cb.checked = false);
  v.dias.forEach(d => {
    const cb = document.querySelector(`input[name="dias"][value="${d}"]`);
    if(cb) cb.checked = true;
  });

  openModal('modal-cadastro');
}

function saveVoluntario() {
  const nome = document.getElementById('nome').value;
  if (!nome.trim()) {
    alert("O campo Nome Completo é obrigatório.");
    return;
  }

  const v = {
    nome: nome,
    cpf: document.getElementById('cpf').value,
    email: document.getElementById('email').value,
    telefone: document.getElementById('telefone').value,
    area: document.getElementById('area-select').value,
    formacao: document.getElementById('formacao').value,
    status: document.getElementById('status-toggle').value,
    obs: document.getElementById('obs').value,
    horaInicio: document.getElementById('hora-inicio').value,
    horaFim: document.getElementById('hora-fim').value,
    dias: Array.from(document.querySelectorAll('input[name="dias"]:checked')).map(cb => cb.value)
  };

  if (voluntarioSendoEditadoId !== null) {
      // Atualiza
      v.id = voluntarioSendoEditadoId;
      const index = voluntarios.findIndex(x => x.id === v.id);
      voluntarios[index] = v;
  } else {
      // Cria novo
      v.id = Date.now(); // Falso ID
      voluntarios.unshift(v);
  }

  renderTabela();
  closeModal('modal-cadastro');
  
  // Se o drawer estiver aberto visualizando esse perfil, atualizamos:
  const drawer = document.getElementById('drawer-profile');
  if(drawer.classList.contains('active') && v.id === currentDrawerProfileId) {
    fillDrawerContent(v);
  }
}

// Drawer de Perfil
let currentDrawerProfileId = null;

function openProfile(id) {
  const v = voluntarios.find(x => x.id === id);
  if(!v) return;
  
  currentDrawerProfileId = id;
  fillDrawerContent(v);
  
  document.getElementById('drawer-overlay').classList.add('active');
  document.getElementById('drawer-profile').classList.add('active');
}

function closeDrawer() {
  document.getElementById('drawer-overlay').classList.remove('active');
  document.getElementById('drawer-profile').classList.remove('active');
  currentDrawerProfileId = null;
}

function fillDrawerContent(v) {
  document.getElementById('profile-avatar').innerText = getInitials(v.nome);
  document.getElementById('profile-name').innerText = v.nome;
  
  document.getElementById('profile-badges').innerHTML = `
    <span class="badge ${getBadgeClassByArea(v.area)}">${v.area}</span>
    <span class="badge ${v.status === 'Ativo' ? 'badge-active' : 'badge-inactive'}">${v.status}</span>
  `;

  document.getElementById('profile-cpf').innerText = v.cpf || '—';
  // Mock para data de nascimento se não estiver preenchida no objeto
  document.getElementById('profile-nascimento').innerText = v.nascimento || '12/05/1990'; 
  
  document.getElementById('profile-email').innerText = v.email || '—';
  document.getElementById('profile-telefone').innerText = v.telefone || '—';
  
  document.getElementById('profile-area').innerText = v.area || '—';
  document.getElementById('profile-formacao').innerText = v.formacao || '—';
  document.getElementById('profile-obs').innerText = v.obs || 'Nenhuma observação.';
  
  document.getElementById('profile-dias').innerHTML = v.dias.map(d => `<span class="pill">${d}</span>`).join('');
  document.getElementById('profile-hora-inicio').innerText = v.horaInicio || '--:--';
  document.getElementById('profile-hora-fim').innerText = v.horaFim || '--:--';
}

function editCurrentProfile() {
  if(!currentDrawerProfileId) return;
  editProfile(currentDrawerProfileId);
}

// Exclusão
function requestDelete(id) {
  voluntarioParaExcluirId = id;
  const v = voluntarios.find(x => x.id === id);
  if(!v) return;
  
  document.getElementById('delete-name').innerText = v.nome;
  openModal('modal-delete');
}

function confirmDelete() {
  if (voluntarioParaExcluirId !== null) {
      voluntarios = voluntarios.filter(x => x.id !== voluntarioParaExcluirId);
      renderTabela();
      
      if(currentDrawerProfileId === voluntarioParaExcluirId) {
          closeDrawer();
      }
      
      closeModal('modal-delete');
      voluntarioParaExcluirId = null;
  }
}

function openDeleteModal() { // Chamado de dentro do Drawer
  if(currentDrawerProfileId) {
    requestDelete(currentDrawerProfileId);
  }
}

function exportData() {
  alert('Funcionalidade de exportação em PDF simulada. (Ação fictícia)');
}
