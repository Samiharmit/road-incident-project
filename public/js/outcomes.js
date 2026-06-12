// Fetch outcomes from API
function fetchOutcomes() {
  const ejected = document.getElementById('filter-ejected').value;
  const hospital = document.getElementById('filter-hospital').value;
  const injury = document.getElementById('filter-injury').value;

  const queryParams = new URLSearchParams({
    ejected: ejected,
    taken: hospital,
    injury: injury
  });

  fetch(`/api/outcomes?${queryParams.toString()}`)
    .then(response => response.json())
    .then(data => {
      const tbody = document.getElementById('outcomes-tbody');
      tbody.innerHTML = '';

      if (data.outcomes.length === 0) {
        const row = document.createElement('tr');
        row.innerHTML = '<td colspan="4" style="text-align: center;">No matching records were found for the selected filters.</td>';
        tbody.appendChild(row);
      } else {
        data.outcomes.forEach(row => {
          const tr = document.createElement('tr');
          tr.innerHTML = `
            <td>${row.ejected_from_vehicle}</td>
            <td>${row.taken_to_hospital}</td>
            <td>${row.injury_outcome}</td>
            <td>${row.total_people}</td>
          `;
          tbody.appendChild(tr);
        });
      }

      document.getElementById('total-people-count').innerText = data.totalCount;
      document.getElementById('insight-text').innerText = generateInsight(ejected, hospital, injury, data.totalCount);
    })
    .catch(err => console.error(err));
}

function generateInsight(ejected, hospital, injury, totalCount) {
  if (totalCount === 0) {
    return 'No matching records were found for the selected filters.';
  }

  if (ejected === 'All' && hospital === 'All' && injury === 'All') {
    return 'The summary shows all available people-related injury outcome records in the database.';
  }

  return 'The filtered result helps compare selected injury outcome patterns based on the chosen ejection, hospitalisation and injury values.';
}

document.getElementById('filter-ejected').addEventListener('change', fetchOutcomes);
document.getElementById('filter-hospital').addEventListener('change', fetchOutcomes);
document.getElementById('filter-injury').addEventListener('change', fetchOutcomes);

document.addEventListener('DOMContentLoaded', fetchOutcomes);
