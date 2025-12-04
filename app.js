let people = [];
function loadData() {
    displayDate();
    displayAttendance();
}
function saveData() {
}
function displayDate() {
    const now = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('dateDisplay').textContent = now.toLocaleDateString('en-US', options);
}
function addPerson() {
    const nameInput = document.getElementById('nameInput');
    const name = nameInput.value.trim();

    if (name === '') {
    alert('Please enter a name');
    return;
}
if (people.some(p => p.name.toLowerCase() === name.toLowerCase())) {
    alert('This person is already in the list');
    return;
}
const person = {
    id: Date.now(),
    name: name,
                status: null, 
                timestamp: null
            };

            people.push(person);
            saveData();
            displayAttendance();
            nameInput.value = '';
            nameInput.focus();
        }

        
        function markAttendance(id, status) {
            const person = people.find(p => p.id === id);
            if (person) {
                person.status = status;
                person.timestamp = new Date().toLocaleTimeString();
                saveData();
                displayAttendance();
            }
        }

        function removePerson(id) {
            if (confirm('Are you sure you want to remove this person?')) {
                people = people.filter(p => p.id !== id);
                saveData();
                displayAttendance();
            }
        }

        
        function displayAttendance() {
            const container = document.getElementById('attendanceContainer');
            
            if (people.length === 0) {
                container.innerHTML = `
                    <div class="empty-state">
                        <div class="empty-state-icon">👥</div>
                        <div>No people added yet. Add someone to start tracking attendance!</div>
                    </div>
                `;
                updateStats();
                return;
            }

            const sortedPeople = [...people].sort((a, b) => {
                const order = { present: 0, null: 1, absent: 2 };
                return order[a.status] - order[b.status];
            });

            container.innerHTML = sortedPeople.map(person => {
                let statusClass = person.status || '';
                let statusText = '';
                let statusBadge = '';

                if (person.status === 'present') {
                    statusText = `Marked present at ${person.timestamp}`;
                    statusBadge = '<span class="status-badge present">✓ Present</span>';
                } else if (person.status === 'absent') {
                    statusText = `Marked absent at ${person.timestamp}`;
                    statusBadge = '<span class="status-badge absent">✗ Absent</span>';
                } else {
                    statusText = 'Not marked yet';
                }

                return `
                    <div class="person-item ${statusClass}">
                        <div class="person-info">
                            <div class="person-name">${person.name} ${statusBadge}</div>
                            <div class="person-status">${statusText}</div>
                        </div>
                        <div class="person-actions">
                            <button class="present-btn" onclick="markAttendance(${person.id}, 'present')">
                                ✓ Present
                            </button>
                            <button class="absent-btn" onclick="markAttendance(${person.id}, 'absent')">
                                ✗ Absent
                            </button>
                            <button class="remove-btn" onclick="removePerson(${person.id})">
                                Remove
                            </button>
                        </div>
                    </div>
                `;
            }).join('');

            updateStats();
        }

       
        function updateStats() {
            const total = people.length;
            const present = people.filter(p => p.status === 'present').length;
            const absent = people.filter(p => p.status === 'absent').length;
            const unmarked = people.filter(p => p.status === null).length;

            document.getElementById('totalCount').textContent = total;
            document.getElementById('presentCount').textContent = present;
            document.getElementById('absentCount').textContent = absent;
            document.getElementById('unmarkedCount').textContent = unmarked;
        }

   
        function clearAll() {
            if (people.length === 0) {
                alert('No data to clear');
                return;
            }

            if (confirm('Are you sure you want to clear all data? This cannot be undone.')) {
                people = [];
                saveData();
                displayAttendance();
            }
        }

      
        document.getElementById('nameInput').addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                addPerson();
            }
        });

       