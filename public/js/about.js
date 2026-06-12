// Load mission data
fetch('/api/mission')
  .then(response => response.json())
  .then(data => {
    // Render mission data
    const section = document.getElementById('mission-section');
    section.innerHTML = '<h3>Mission & Values</h3>';
    data.forEach(item => {
      const block = document.createElement('div');
      block.className = 'entity-block';
      block.innerHTML = `<p><span class="entity-label">${item.section_title}:</span> ${item.section_body}</p>`;
      section.appendChild(block);
    });
  })
  .catch(err => console.error(err));

// Load target personas
fetch('/api/personas')
  .then(response => response.json())
  .then(data => {
    // Render target personas
    const container = document.getElementById('personas-container');
    container.innerHTML = '';
    data.forEach(item => {
      const block = document.createElement('div');
      block.className = 'entity-block';
      block.innerHTML = `
        <h4>${item.name} (${item.user_group})</h4>
        <p><span class="entity-label">Description:</span> ${item.description}</p>
        <p><span class="entity-label">Information Needs:</span> ${item.needs}</p>
        <p><span class="entity-label">Goals:</span> ${item.goals}</p>
      `;
      container.appendChild(block);
    });
  })
  .catch(err => console.error(err));

// Load team details
fetch('/api/team')
  .then(response => response.json())
  .then(data => {
    // Render team details
    const container = document.getElementById('team-container');
    container.innerHTML = '';
    data.forEach(item => {
      const block = document.createElement('div');
      block.className = 'entity-block';
      block.innerHTML = `<p><span class="entity-label">Student:</span> ${item.name} (${item.student_number})</p>`;
      container.appendChild(block);
    });
  })
  .catch(err => console.error(err));
