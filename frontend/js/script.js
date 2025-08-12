// API Service
const apiService = {
    baseUrl: 'http://localhost:5000/api',

    async fetchData() {
        const response = await fetch(`${this.baseUrl}/data`);
        return await response.json();
    },

    async saveData(data) {
        const response = await fetch(`${this.baseUrl}/data`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data)
        });
        return await response.json();
    },

    // Customers
    async getCustomers() {
        const response = await fetch(`${this.baseUrl}/customers`);
        return await response.json();
    },

    async addCustomer(customer) {
        const response = await fetch(`${this.baseUrl}/customers`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(customer)
        });
        return await response.json();
    },

    async updateCustomer(customer) {
        const response = await fetch(`${this.baseUrl}/customers/${customer.id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(customer)
        });
        return await response.json();
    },

    async deleteCustomer(id) {
        const response = await fetch(`${this.baseUrl}/customers/${id}`, {
            method: 'DELETE'
        });
        return await response.json();
    },

    // Vehicles
    async getVehicles() {
        const response = await fetch(`${this.baseUrl}/vehicles`);
        return await response.json();
    },

    async addVehicle(vehicle) {
        const response = await fetch(`${this.baseUrl}/vehicles`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(vehicle)
        });
        return await response.json();
    },

    async updateVehicle(vehicle) {
        const response = await fetch(`${this.baseUrl}/vehicles/${vehicle.id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(vehicle)
        });
        return await response.json();
    },

    async deleteVehicle(id) {
        const response = await fetch(`${this.baseUrl}/vehicles/${id}`, {
            method: 'DELETE'
        });
        return await response.json();
    },

    // Services
    async getServices() {
        const response = await fetch(`${this.baseUrl}/services`);
        return await response.json();
    },

    async addService(service) {
        const response = await fetch(`${this.baseUrl}/services`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(service)
        });
        return await response.json();
    },

    async updateService(service) {
        const response = await fetch(`${this.baseUrl}/services/${service.id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(service)
        });
        return await response.json();
    },

    async deleteService(id) {
        const response = await fetch(`${this.baseUrl}/services/${id}`, {
            method: 'DELETE'
        });
        return await response.json();
    },

    // Mechanics
    async getMechanics() {
        const response = await fetch(`${this.baseUrl}/mechanics`);
        return await response.json();
    },

    async addMechanic(mechanic) {
        const response = await fetch(`${this.baseUrl}/mechanics`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(mechanic)
        });
        return await response.json();
    },

    async updateMechanic(mechanic) {
        const response = await fetch(`${this.baseUrl}/mechanics/${mechanic.id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(mechanic)
        });
        return await response.json();
    },

    async deleteMechanic(id) {
        const response = await fetch(`${this.baseUrl}/mechanics/${id}`, {
            method: 'DELETE'
        });
        return await response.json();
    },

    // Inventory
    async getInventory() {
        const response = await fetch(`${this.baseUrl}/inventory`);
        return await response.json();
    },

    async addInventoryItem(item) {
        const response = await fetch(`${this.baseUrl}/inventory`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(item)
        });
        return await response.json();
    },

    async updateInventoryItem(item) {
        const response = await fetch(`${this.baseUrl}/inventory/${item.id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(item)
        });
        return await response.json();
    },

    async deleteInventoryItem(id) {
        const response = await fetch(`${this.baseUrl}/inventory/${id}`, {
            method: 'DELETE'
        });
        return await response.json();
    },

    // Settings
    async getSettings() {
        const response = await fetch(`${this.baseUrl}/settings`);
        return await response.json();
    },

    async updateSettings(settings) {
        const response = await fetch(`${this.baseUrl}/settings`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(settings)
        });
        return await response.json();
    }
};

// Data Storage
let database = {
    customers: [],
    vehicles: [],
    services: [],
    mechanics: [],
    inventory: [],
    settings: {}
};

// Initialize the application
document.addEventListener('DOMContentLoaded', async function() {
    await loadData();
    setupAutosave();
    updateActiveNav();
    
    // Initialize charts if on dashboard
    if (document.getElementById('serviceStatusChart')) {
        initCharts();
    }
    
    // Load data for current page
    const currentPage = window.location.pathname.split('/').pop().replace('.html', '');
    if (currentPage !== 'index' && currentPage !== '') {
        loadPageData(currentPage);
    }
});

// Load data from backend
async function loadData() {
    try {
        database = await apiService.fetchData();
        console.log('Data loaded from backend');
        
        // Update UI based on loaded data
        updateDashboardStats();
        populateRecentServices();
    } catch (error) {
        console.error('Failed to load data:', error);
    }
}

// Save data to backend
async function saveData() {
    try {
        await apiService.saveData(database);
        showAutosaveNotification();
    } catch (error) {
        console.error('Failed to save data:', error);
    }
}

// Setup autosave every 30 seconds
function setupAutosave() {
    setInterval(saveData, 30000);
    
    // Also save on beforeunload
    window.addEventListener('beforeunload', function() {
        saveData();
    });
}

// Show autosave notification
function showAutosaveNotification() {
    const notification = document.createElement('div');
    notification.className = 'autosave-notification';
    notification.textContent = 'Data tersimpan otomatis';
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.display = 'block';
        setTimeout(() => {
            notification.style.opacity = '0';
            setTimeout(() => {
                notification.remove();
            }, 500);
        }, 2000);
    }, 0);
}

// Create manual save checkpoint
function createCheckpoint() {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const checkpointKey = `autocareCheckpoint_${timestamp}`;
    localStorage.setItem(checkpointKey, JSON.stringify(database));
    
    // Show notification
    alert(`Checkpoint created: ${timestamp}`);
}

// Update active navigation
function updateActiveNav() {
    const currentPage = window.location.pathname.split('/').pop().replace('.html', '');
    const navItems = document.querySelectorAll('.sidebar nav ul li');
    
    navItems.forEach(item => {
        item.classList.remove('active');
        const link = item.querySelector('a');
        if (link.getAttribute('href').includes(currentPage) || 
            (currentPage === 'index' && link.getAttribute('href') === '#')) {
            item.classList.add('active');
        }
    });
}

// Dashboard specific functions
function updateDashboardStats() {
    if (!document.getElementById('today-service')) return;
    
    const today = new Date().toISOString().split('T')[0];
    const todayServices = database.services.filter(s => s.date === today).length;
    const completedServices = database.services.filter(s => s.status === 'completed').length;
    const inProgressServices = database.services.filter(s => s.status === 'in_progress').length;
    
    // Calculate monthly income
    const currentMonth = new Date().getMonth() + 1;
    const currentYear = new Date().getFullYear();
    const monthlyIncome = database.services
        .filter(s => {
            const serviceDate = new Date(s.date);
            return serviceDate.getMonth() + 1 === currentMonth && 
                   serviceDate.getFullYear() === currentYear &&
                   s.status === 'completed';
        })
        .reduce((sum, service) => sum + (service.cost || 0), 0);
    
    document.getElementById('today-service').textContent = todayServices;
    document.getElementById('completed-service').textContent = completedServices;
    document.getElementById('in-progress').textContent = inProgressServices;
    document.getElementById('monthly-income').textContent = `Rp ${monthlyIncome.toLocaleString('id-ID')}`;
}

function populateRecentServices() {
    if (!document.getElementById('recent-service-table')) return;
    
    const tbody = document.querySelector('#recent-service-table tbody');
    tbody.innerHTML = '';
    
    // Sort by date descending and get last 5
    const recentServices = [...database.services]
        .sort((a, b) => new Date(b.date) - new Date(a.date))
        .slice(0, 5);
    
    recentServices.forEach(service => {
        const customer = database.customers.find(c => c.id === service.customerId);
        const vehicle = database.vehicles.find(v => v.id === service.vehicleId);
        
        if (!customer || !vehicle) return;
        
        const row = document.createElement('tr');
        
        row.innerHTML = `
            <td>SRV-${service.id.toString().padStart(4, '0')}</td>
            <td>${customer.name}</td>
            <td>${vehicle.brand} ${vehicle.model} (${vehicle.licensePlate})</td>
            <td><span class="status-badge ${getStatusClass(service.status)}">${getStatusText(service.status)}</span></td>
            <td>
                <button class="btn-action btn-edit" onclick="editService(${service.id})"><i class="fas fa-edit"></i></button>
                <button class="btn-action btn-delete" onclick="deleteService(${service.id})"><i class="fas fa-trash"></i></button>
            </td>
        `;
        
        tbody.appendChild(row);
    });
}

function getStatusClass(status) {
    switch(status) {
        case 'waiting': return 'status-waiting';
        case 'diagnosis': return 'status-diagnosis';
        case 'in_progress': return 'status-repair';
        case 'completed': return 'status-completed';
        default: return '';
    }
}

function getStatusText(status) {
    switch(status) {
        case 'waiting': return 'Menunggu';
        case 'diagnosis': return 'Diagnosis';
        case 'in_progress': return 'Perbaikan';
        case 'completed': return 'Selesai';
        default: return status;
    }
}

function initCharts() {
    const ctx = document.getElementById('serviceStatusChart').getContext('2d');
    
    const statusCounts = {
        waiting: database.services.filter(s => s.status === 'waiting').length,
        diagnosis: database.services.filter(s => s.status === 'diagnosis').length,
        in_progress: database.services.filter(s => s.status === 'in_progress').length,
        completed: database.services.filter(s => s.status === 'completed').length
    };
    
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Menunggu', 'Diagnosis', 'Perbaikan', 'Selesai'],
            datasets: [{
                data: Object.values(statusCounts),
                backgroundColor: [
                    '#fff3cd',
                    '#cce5ff',
                    '#ffe8cc',
                    '#d4edda'
                ],
                borderColor: [
                    '#856404',
                    '#004085',
                    '#804d00',
                    '#155724'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom',
                }
            }
        }
    });
}

// Modal functions
function openNewServiceModal() {
    document.getElementById('newServiceModal').style.display = 'block';
    populateCustomerDropdown();
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

async function populateCustomerDropdown() {
    const select = document.getElementById('customerSelect');
    select.innerHTML = '<option value="">Pilih Pelanggan</option>';
    
    try {
        const customers = await apiService.getCustomers();
        customers.forEach(customer => {
            const option = document.createElement('option');
            option.value = customer.id;
            option.textContent = customer.name;
            select.appendChild(option);
        });
    } catch (error) {
        console.error('Failed to load customers:', error);
    }
}

async function populateVehicleDropdown(customerId) {
    const select = document.getElementById('vehicleSelect');
    select.innerHTML = '<option value="">Pilih Kendaraan</option>';
    
    if (!customerId) return;
    
    try {
        const vehicles = await apiService.getVehicles();
        vehicles
            .filter(vehicle => vehicle.customerId == customerId)
            .forEach(vehicle => {
                const option = document.createElement('option');
                option.value = vehicle.id;
                option.textContent = `${vehicle.brand} ${vehicle.model} (${vehicle.licensePlate})`;
                select.appendChild(option);
            });
    } catch (error) {
        console.error('Failed to load vehicles:', error);
    }
}

// Event listeners for modals
document.getElementById('customerSelect')?.addEventListener('change', function() {
    if (this.value) {
        populateVehicleDropdown(this.value);
    }
});

document.getElementById('serviceForm')?.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const customerId = parseInt(document.getElementById('customerSelect').value);
    const vehicleId = parseInt(document.getElementById('vehicleSelect').value);
    const complaint = document.getElementById('complaint').value;
    
    try {
        const newService = {
            customerId,
            vehicleId,
            date: new Date().toISOString().split('T')[0],
            complaint,
            status: 'waiting',
            cost: 0
        };
        
        await apiService.addService(newService);
        closeModal('newServiceModal');
        await loadData();
        
        // Reset form
        this.reset();
    } catch (error) {
        console.error('Failed to add service:', error);
        alert('Gagal menambahkan service');
    }
});

// Page specific data loading
async function loadPageData(page) {
    switch(page) {
        case 'pelanggan':
            await renderCustomersTable();
            break;
        case 'kendaraan':
            await renderVehiclesTable();
            break;
        case 'service':
            await renderServicesTable();
            break;
        case 'mekanik':
            await renderMechanicsTable();
            break;
        case 'inventaris':
            await renderInventoryTable();
            break;
        case 'laporan':
            await renderReports();
            break;
        case 'pengaturan':
            await renderSettingsForm();
            break;
    }
}

// Customers page
async function renderCustomersTable() {
    const tbody = document.querySelector('#customersTable tbody');
    if (!tbody) return;
    
    try {
        const customers = await apiService.getCustomers();
        tbody.innerHTML = '';
        
        customers.forEach(customer => {
            const row = document.createElement('tr');
            
            row.innerHTML = `
                <td>${customer.id}</td>
                <td>${customer.name}</td>
                <td>${customer.email}</td>
                <td>${customer.phone}</td>
                <td>${customer.address}</td>
                <td>
                    <button class="btn-action btn-edit" onclick="editCustomer(${customer.id})"><i class="fas fa-edit"></i></button>
                    <button class="btn-action btn-delete" onclick="deleteCustomer(${customer.id})"><i class="fas fa-trash"></i></button>
                </td>
            `;
            
            tbody.appendChild(row);
        });
    } catch (error) {
        console.error('Failed to load customers:', error);
    }
}

function openNewCustomerModal() {
    document.getElementById('newCustomerModal').style.display = 'block';
    document.getElementById('customerForm').reset();
    document.getElementById('customerForm').dataset.id = '';
}

async function saveCustomer(e) {
    e.preventDefault();
    
    const form = e.target;
    const customer = {
        name: form.name.value,
        email: form.email.value,
        phone: form.phone.value,
        address: form.address.value
    };
    
    try {
        if (form.dataset.id) {
            // Update existing customer
            customer.id = parseInt(form.dataset.id);
            await apiService.updateCustomer(customer);
        } else {
            // Add new customer
            await apiService.addCustomer(customer);
        }
        
        closeModal('newCustomerModal');
        await renderCustomersTable();
    } catch (error) {
        console.error('Failed to save customer:', error);
        alert('Gagal menyimpan pelanggan');
    }
}

async function editCustomer(id) {
    try {
        const customers = await apiService.getCustomers();
        const customer = customers.find(c => c.id === id);
        if (!customer) return;
        
        const form = document.getElementById('customerForm');
        form.name.value = customer.name;
        form.email.value = customer.email;
        form.phone.value = customer.phone;
        form.address.value = customer.address;
        form.dataset.id = customer.id;
        
        document.getElementById('newCustomerModal').style.display = 'block';
    } catch (error) {
        console.error('Failed to edit customer:', error);
    }
}

async function deleteCustomer(id) {
    if (confirm('Apakah Anda yakin ingin menghapus pelanggan ini?')) {
        try {
            await apiService.deleteCustomer(id);
            await renderCustomersTable();
        } catch (error) {
            console.error('Failed to delete customer:', error);
            alert('Gagal menghapus pelanggan');
        }
    }
}

// Vehicles page
async function renderVehiclesTable() {
    const tbody = document.querySelector('#vehiclesTable tbody');
    if (!tbody) return;
    
    try {
        const vehicles = await apiService.getVehicles();
        const customers = await apiService.getCustomers();
        
        tbody.innerHTML = '';
        
        vehicles.forEach(vehicle => {
            const customer = customers.find(c => c.id === vehicle.customerId);
            const customerName = customer ? customer.name : 'Unknown';
            
            const row = document.createElement('tr');
            
            row.innerHTML = `
                <td>${vehicle.id}</td>
                <td>${customerName}</td>
                <td>${vehicle.licensePlate}</td>
                <td>${vehicle.brand}</td>
                <td>${vehicle.model}</td>
                <td>${vehicle.year}</td>
                <td>
                    <button class="btn-action btn-edit" onclick="editVehicle(${vehicle.id})"><i class="fas fa-edit"></i></button>
                    <button class="btn-action btn-delete" onclick="deleteVehicle(${vehicle.id})"><i class="fas fa-trash"></i></button>
                </td>
            `;
            
            tbody.appendChild(row);
        });
    } catch (error) {
        console.error('Failed to load vehicles:', error);
    }
}

async function openNewVehicleModal() {
    document.getElementById('newVehicleModal').style.display = 'block';
    document.getElementById('vehicleForm').reset();
    document.getElementById('vehicleForm').dataset.id = '';
    
    try {
        // Populate customer dropdown
        const customerSelect = document.getElementById('vehicleCustomerSelect');
        customerSelect.innerHTML = '<option value="">Pilih Pelanggan</option>';
        
        const customers = await apiService.getCustomers();
        customers.forEach(customer => {
            const option = document.createElement('option');
            option.value = customer.id;
            option.textContent = customer.name;
            customerSelect.appendChild(option);
        });
    } catch (error) {
        console.error('Failed to load customers:', error);
    }
}

async function saveVehicle(e) {
    e.preventDefault();
    
    const form = e.target;
    const vehicle = {
        customerId: parseInt(form.customerId.value),
        licensePlate: form.licensePlate.value,
        brand: form.brand.value,
        model: form.model.value,
        year: parseInt(form.year.value)
    };
    
    try {
        if (form.dataset.id) {
            // Update existing vehicle
            vehicle.id = parseInt(form.dataset.id);
            await apiService.updateVehicle(vehicle);
        } else {
            // Add new vehicle
            await apiService.addVehicle(vehicle);
        }
        
        closeModal('newVehicleModal');
        await renderVehiclesTable();
    } catch (error) {
        console.error('Failed to save vehicle:', error);
        alert('Gagal menyimpan kendaraan');
    }
}

async function editVehicle(id) {
    try {
        const vehicles = await apiService.getVehicles();
        const vehicle = vehicles.find(v => v.id === id);
        if (!vehicle) return;
        
        const form = document.getElementById('vehicleForm');
        form.customerId.value = vehicle.customerId;
        form.licensePlate.value = vehicle.licensePlate;
        form.brand.value = vehicle.brand;
        form.model.value = vehicle.model;
        form.year.value = vehicle.year;
        form.dataset.id = vehicle.id;
        
        // Populate customer dropdown
        const customerSelect = document.getElementById('vehicleCustomerSelect');
        customerSelect.innerHTML = '<option value="">Pilih Pelanggan</option>';
        
        const customers = await apiService.getCustomers();
        customers.forEach(customer => {
            const option = document.createElement('option');
            option.value = customer.id;
            option.textContent = customer.name;
            option.selected = customer.id === vehicle.customerId;
            customerSelect.appendChild(option);
        });
        
        document.getElementById('newVehicleModal').style.display = 'block';
    } catch (error) {
        console.error('Failed to edit vehicle:', error);
    }
}

async function deleteVehicle(id) {
    if (confirm('Apakah Anda yakin ingin menghapus kendaraan ini?')) {
        try {
            await apiService.deleteVehicle(id);
            await renderVehiclesTable();
        } catch (error) {
            console.error('Failed to delete vehicle:', error);
            alert('Gagal menghapus kendaraan');
        }
    }
}

// Services page
async function renderServicesTable() {
    const tbody = document.querySelector('#servicesTable tbody');
    if (!tbody) return;
    
    try {
        const services = await apiService.getServices();
        const customers = await apiService.getCustomers();
        const vehicles = await apiService.getVehicles();
        
        tbody.innerHTML = '';
        
        services.forEach(service => {
            const customer = customers.find(c => c.id === service.customerId);
            const vehicle = vehicles.find(v => v.id === service.vehicleId);
            
            if (!customer || !vehicle) return;
            
            const row = document.createElement('tr');
            
            row.innerHTML = `
                <td>SRV-${service.id.toString().padStart(4, '0')}</td>
                <td>${customer.name}</td>
                <td>${vehicle.brand} ${vehicle.model} (${vehicle.licensePlate})</td>
                <td>${service.date}</td>
                <td><span class="status-badge ${getStatusClass(service.status)}">${getStatusText(service.status)}</span></td>
                <td>Rp ${service.cost.toLocaleString('id-ID')}</td>
                <td>
                    <button class="btn-action btn-edit" onclick="editService(${service.id})"><i class="fas fa-edit"></i></button>
                    <button class="btn-action btn-delete" onclick="deleteService(${service.id})"><i class="fas fa-trash"></i></button>
                </td>
            `;
            
            tbody.appendChild(row);
        });
    } catch (error) {
        console.error('Failed to load services:', error);
    }
}

async function openNewServiceModal() {
    document.getElementById('newServiceModal').style.display = 'block';
    document.getElementById('serviceForm').reset();
    
    await populateCustomerDropdown();
    populateVehicleDropdown();
}

async function saveService(e) {
    e.preventDefault();
    
    const form = e.target;
    const service = {
        customerId: parseInt(form.customerId.value),
        vehicleId: parseInt(form.vehicleId.value),
        date: form.date.value || new Date().toISOString().split('T')[0],
        complaint: form.complaint.value,
        status: form.status.value || 'waiting',
        cost: parseFloat(form.cost.value) || 0,
        mechanicId: form.mechanicId.value ? parseInt(form.mechanicId.value) : null
    };
    
    try {
        if (form.dataset.id) {
            // Update existing service
            service.id = parseInt(form.dataset.id);
            await apiService.updateService(service);
        } else {
            // Add new service
            await apiService.addService(service);
        }
        
        closeModal('newServiceModal');
        await renderServicesTable();
    } catch (error) {
        console.error('Failed to save service:', error);
        alert('Gagal menyimpan service');
    }
}

async function editService(id) {
    try {
        const services = await apiService.getServices();
        const service = services.find(s => s.id === id);
        if (!service) return;
        
        const form = document.getElementById('serviceForm');
        form.customerId.value = service.customerId;
        await populateVehicleDropdown(service.customerId);
        
        // Need to set vehicle after dropdown is populated
        setTimeout(() => {
            form.vehicleId.value = service.vehicleId;
        }, 100);
        
        form.date.value = service.date;
        form.complaint.value = service.complaint;
        form.status.value = service.status;
        form.cost.value = service.cost;
        form.dataset.id = service.id;
        
        // Populate mechanic dropdown if exists
        if (document.getElementById('mechanicId')) {
            const mechanicSelect = document.getElementById('mechanicId');
            mechanicSelect.innerHTML = '<option value="">Pilih Mekanik</option>';
            
            const mechanics = await apiService.getMechanics();
            mechanics.forEach(mechanic => {
                const option = document.createElement('option');
                option.value = mechanic.id;
                option.textContent = mechanic.name;
                option.selected = mechanic.id === service.mechanicId;
                mechanicSelect.appendChild(option);
            });
        }
        
        document.getElementById('newServiceModal').style.display = 'block';
    } catch (error) {
        console.error('Failed to edit service:', error);
    }
}

async function deleteService(id) {
    if (confirm('Apakah Anda yakin ingin menghapus service ini?')) {
        try {
            await apiService.deleteService(id);
            await renderServicesTable();
        } catch (error) {
            console.error('Failed to delete service:', error);
            alert('Gagal menghapus service');
        }
    }
}

// Mechanics page
async function renderMechanicsTable() {
    const tbody = document.querySelector('#mechanicsTable tbody');
    if (!tbody) return;
    
    try {
        const mechanics = await apiService.getMechanics();
        tbody.innerHTML = '';
        
        mechanics.forEach(mechanic => {
            const row = document.createElement('tr');
            
            row.innerHTML = `
                <td>${mechanic.id}</td>
                <td>${mechanic.name}</td>
                <td>${mechanic.specialization}</td>
                <td>${mechanic.phone}</td>
                <td>${mechanic.address}</td>
                <td>
                    <button class="btn-action btn-edit" onclick="editMechanic(${mechanic.id})"><i class="fas fa-edit"></i></button>
                    <button class="btn-action btn-delete" onclick="deleteMechanic(${mechanic.id})"><i class="fas fa-trash"></i></button>
                </td>
            `;
            
            tbody.appendChild(row);
        });
    } catch (error) {
        console.error('Failed to load mechanics:', error);
    }
}

function openNewMechanicModal() {
    document.getElementById('newMechanicModal').style.display = 'block';
    document.getElementById('mechanicForm').reset();
    document.getElementById('mechanicForm').dataset.id = '';
}

async function saveMechanic(e) {
    e.preventDefault();
    
    const form = e.target;
    const mechanic = {
        name: form.name.value,
        specialization: form.specialization.value,
        phone: form.phone.value,
        address: form.address.value
    };
    
    try {
        if (form.dataset.id) {
            // Update existing mechanic
            mechanic.id = parseInt(form.dataset.id);
            await apiService.updateMechanic(mechanic);
        } else {
            // Add new mechanic
            await apiService.addMechanic(mechanic);
        }
        
        closeModal('newMechanicModal');
        await renderMechanicsTable();
    } catch (error) {
        console.error('Failed to save mechanic:', error);
        alert('Gagal menyimpan mekanik');
    }
}

async function editMechanic(id) {
    try {
        const mechanics = await apiService.getMechanics();
        const mechanic = mechanics.find(m => m.id === id);
        if (!mechanic) return;
        
        const form = document.getElementById('mechanicForm');
        form.name.value = mechanic.name;
        form.specialization.value = mechanic.specialization;
        form.phone.value = mechanic.phone;
        form.address.value = mechanic.address;
        form.dataset.id = mechanic.id;
        
        document.getElementById('newMechanicModal').style.display = 'block';
    } catch (error) {
        console.error('Failed to edit mechanic:', error);
    }
}

async function deleteMechanic(id) {
    if (confirm('Apakah Anda yakin ingin menghapus mekanik ini?')) {
        try {
            await apiService.deleteMechanic(id);
            await renderMechanicsTable();
        } catch (error) {
            console.error('Failed to delete mechanic:', error);
            alert('Gagal menghapus mekanik');
        }
    }
}

// Inventory page
async function renderInventoryTable() {
    const tbody = document.querySelector('#inventoryTable tbody');
    if (!tbody) return;
    
    try {
        const inventory = await apiService.getInventory();
        tbody.innerHTML = '';
        
        inventory.forEach(item => {
            const row = document.createElement('tr');
            
            row.innerHTML = `
                <td>${item.id}</td>
                <td>${item.name}</td>
                <td>${item.category}</td>
                <td>${item.stock}</td>
                <td>Rp ${item.price.toLocaleString('id-ID')}</td>
                <td>
                    <button class="btn-action btn-edit" onclick="editInventoryItem(${item.id})"><i class="fas fa-edit"></i></button>
                    <button class="btn-action btn-delete" onclick="deleteInventoryItem(${item.id})"><i class="fas fa-trash"></i></button>
                </td>
            `;
            
            tbody.appendChild(row);
        });
    } catch (error) {
        console.error('Failed to load inventory:', error);
    }
}

function openNewInventoryModal() {
    document.getElementById('newInventoryModal').style.display = 'block';
    document.getElementById('inventoryForm').reset();
    document.getElementById('inventoryForm').dataset.id = '';
}

async function saveInventoryItem(e) {
    e.preventDefault();
    
    const form = e.target;
    const item = {
        name: form.name.value,
        category: form.category.value,
        stock: parseInt(form.stock.value) || 0,
        price: parseFloat(form.price.value) || 0
    };
    
    try {
        if (form.dataset.id) {
            // Update existing item
            item.id = parseInt(form.dataset.id);
            await apiService.updateInventoryItem(item);
        } else {
            // Add new item
            await apiService.addInventoryItem(item);
        }
        
        closeModal('newInventoryModal');
        await renderInventoryTable();
    } catch (error) {
        console.error('Failed to save inventory item:', error);
        alert('Gagal menyimpan item inventaris');
    }
}

async function editInventoryItem(id) {
    try {
        const inventory = await apiService.getInventory();
        const item = inventory.find(i => i.id === id);
        if (!item) return;
        
        const form = document.getElementById('inventoryForm');
        form.name.value = item.name;
        form.category.value = item.category;
        form.stock.value = item.stock;
        form.price.value = item.price;
        form.dataset.id = item.id;
        
        document.getElementById('newInventoryModal').style.display = 'block';
    } catch (error) {
        console.error('Failed to edit inventory item:', error);
    }
}

async function deleteInventoryItem(id) {
    if (confirm('Apakah Anda yakin ingin menghapus item ini?')) {
        try {
            await apiService.deleteInventoryItem(id);
            await renderInventoryTable();
        } catch (error) {
            console.error('Failed to delete inventory item:', error);
            alert('Gagal menghapus item inventaris');
        }
    }
}

// Reports page
async function renderReports() {
    if (!document.getElementById('reportsContainer')) return;
    
    try {
        // Clear previous content
        document.getElementById('reportsContainer').innerHTML = `
            <div class="report-header">
                <h2>Laporan Bengkel</h2>
                <div class="report-controls">
                    <select id="reportPeriod" class="form-control">
                        <option value="7days">7 Hari Terakhir</option>
                        <option value="30days">30 Hari Terakhir</option>
                        <option value="month" selected>Bulan Ini</option>
                        <option value="year">Tahun Ini</option>
                        <option value="all">Semua Data</option>
                    </select>
                    <button id="generateReportBtn" class="btn btn-primary">Generate Laporan</button>
                    <button id="exportReportBtn" class="btn btn-success">Export ke PDF</button>
                </div>
            </div>
            <div class="report-content">
                <div class="loading-spinner">
                    <div class="spinner-border text-primary" role="status">
                        <span class="sr-only">Loading...</span>
                    </div>
                    <p>Memuat data laporan...</p>
                </div>
            </div>
        `;
        
        // Add event listeners
        document.getElementById('generateReportBtn').addEventListener('click', generateReport);
        document.getElementById('exportReportBtn').addEventListener('click', exportReportToPDF);
        
        // Initial report generation
        await generateReport();
    } catch (error) {
        console.error('Failed to initialize reports:', error);
        document.getElementById('reportsContainer').innerHTML = `
            <div class="alert alert-danger">
                Gagal memuat laporan: ${error.message}
            </div>
        `;
    }
}

async function generateReport() {
    try {
        const reportContent = document.querySelector('.report-content');
        const period = document.getElementById('reportPeriod').value;
        
        // Show loading
        reportContent.innerHTML = `
            <div class="loading-spinner">
                <div class="spinner-border text-primary" role="status">
                    <span class="sr-only">Loading...</span>
                </div>
                <p>Membuat laporan...</p>
            </div>
        `;
        
        // Get data
        const [services, customers, vehicles, mechanics] = await Promise.all([
            apiService.getServices(),
            apiService.getCustomers(),
            apiService.getVehicles(),
            apiService.getMechanics()
        ]);
        
        // Filter services by period
        const filteredServices = filterServicesByPeriod(services, period);
        
        // Generate report content
        reportContent.innerHTML = `
            <div class="report-summary">
                <div class="summary-card">
                    <h3>Total Layanan</h3>
                    <p>${filteredServices.length}</p>
                </div>
                <div class="summary-card">
                    <h3>Layanan Selesai</h3>
                    <p>${filteredServices.filter(s => s.status === 'completed').length}</p>
                </div>
                <div class="summary-card">
                    <h3>Total Pendapatan</h3>
                    <p>Rp ${filteredServices.reduce((sum, s) => sum + (s.cost || 0), 0).toLocaleString('id-ID')}</p>
                </div>
                <div class="summary-card">
                    <h3>Pelanggan Aktif</h3>
                    <p>${[...new Set(filteredServices.map(s => s.customerId))].length}</p>
                </div>
            </div>
            <div class="report-charts">
                <div class="chart-container">
                    <canvas id="incomeChart"></canvas>
                </div>
                <div class="chart-container">
                    <canvas id="servicesChart"></canvas>
                </div>
            </div>
            <div class="report-details">
                <h3>Detail Layanan</h3>
                <div class="table-responsive">
                    <table class="table table-striped">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Tanggal</th>
                                <th>Pelanggan</th>
                                <th>Kendaraan</th>
                                <th>Keluhan</th>
                                <th>Status</th>
                                <th>Biaya</th>
                                <th>Mekanik</th>
                            </tr>
                        </thead>
                        <tbody id="reportDetailsBody"></tbody>
                    </table>
                </div>
            </div>
        `;
        
        // Populate details table
        const detailsBody = document.getElementById('reportDetailsBody');
        detailsBody.innerHTML = '';
        
        filteredServices.forEach(service => {
            const customer = customers.find(c => c.id === service.customerId) || {};
            const vehicle = vehicles.find(v => v.id === service.vehicleId) || {};
            const mechanic = mechanics.find(m => m.id === service.mechanicId) || {};
            
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>SRV-${service.id.toString().padStart(4, '0')}</td>
                <td>${service.date}</td>
                <td>${customer.name || 'Unknown'}</td>
                <td>${vehicle.brand || ''} ${vehicle.model || ''} ${vehicle.licensePlate ? `(${vehicle.licensePlate})` : ''}</td>
                <td>${service.complaint.split('\n')[0]}</td>
                <td><span class="status-badge ${getStatusClass(service.status)}">${getStatusText(service.status)}</span></td>
                <td>Rp ${(service.cost || 0).toLocaleString('id-ID')}</td>
                <td>${mechanic.name || '-'}</td>
            `;
            detailsBody.appendChild(row);
        });
        
        // Generate charts
        generateIncomeChart(filteredServices);
        generateServicesChart(filteredServices);
        
    } catch (error) {
        console.error('Failed to generate report:', error);
        document.querySelector('.report-content').innerHTML = `
            <div class="alert alert-danger">
                Gagal membuat laporan: ${error.message}
            </div>
        `;
    }
}

function filterServicesByPeriod(services, period) {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    
    return services.filter(service => {
        const serviceDate = new Date(service.date);
        
        switch(period) {
            case '7days':
                const sevenDaysAgo = new Date(today);
                sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
                return serviceDate >= sevenDaysAgo;
                
            case '30days':
                const thirtyDaysAgo = new Date(today);
                thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
                return serviceDate >= thirtyDaysAgo;
                
            case 'month':
                return serviceDate.getMonth() === today.getMonth() && 
                       serviceDate.getFullYear() === today.getFullYear();
                       
            case 'year':
                return serviceDate.getFullYear() === today.getFullYear();
                
            default: // 'all'
                return true;
        }
    });
}

function generateIncomeChart(services) {
    const ctx = document.getElementById('incomeChart').getContext('2d');
    
    // Group by month
    const monthlyData = {};
    services.forEach(service => {
        if (service.status !== 'completed') return;
        
        const date = new Date(service.date);
        const monthYear = `${date.getMonth() + 1}/${date.getFullYear()}`;
        
        if (!monthlyData[monthYear]) {
            monthlyData[monthYear] = 0;
        }
        monthlyData[monthYear] += service.cost || 0;
    });
    
    // Sort by date
    const sortedMonths = Object.keys(monthlyData).sort((a, b) => {
        const [monthA, yearA] = a.split('/').map(Number);
        const [monthB, yearB] = b.split('/').map(Number);
        return yearA - yearB || monthA - monthB;
    });
    
    const labels = sortedMonths.map(month => {
        const [m, y] = month.split('/');
        return new Date(y, m - 1).toLocaleDateString('id-ID', { month: 'long', year: 'numeric' });
    });
    
    const data = sortedMonths.map(month => monthlyData[month]);
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Pendapatan',
                data: data,
                backgroundColor: 'rgba(54, 162, 235, 0.7)',
                borderColor: 'rgba(54, 162, 235, 1)',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return 'Rp ' + context.raw.toLocaleString('id-ID');
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return 'Rp ' + value.toLocaleString('id-ID');
                        }
                    }
                }
            }
        }
    });
}

function generateServicesChart(services) {
    const ctx = document.getElementById('servicesChart').getContext('2d');
    
    // Group by status
    const statusCounts = {
        waiting: 0,
        diagnosis: 0,
        in_progress: 0,
        completed: 0
    };
    
    services.forEach(service => {
        statusCounts[service.status] = (statusCounts[service.status] || 0) + 1;
    });
    
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Menunggu', 'Diagnosis', 'Perbaikan', 'Selesai'],
            datasets: [{
                data: [
                    statusCounts.waiting,
                    statusCounts.diagnosis,
                    statusCounts.in_progress,
                    statusCounts.completed
                ],
                backgroundColor: [
                    'rgba(255, 206, 86, 0.7)',
                    'rgba(54, 162, 235, 0.7)',
                    'rgba(255, 99, 132, 0.7)',
                    'rgba(75, 192, 192, 0.7)'
                ],
                borderColor: [
                    'rgba(255, 206, 86, 1)',
                    'rgba(54, 162, 235, 1)',
                    'rgba(255, 99, 132, 1)',
                    'rgba(75, 192, 192, 1)'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom',
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const label = context.label || '';
                            const value = context.raw || 0;
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = Math.round((value / total) * 100);
                            return `${label}: ${value} (${percentage}%)`;
                        }
                    }
                }
            }
        }
    });
}

async function exportReportToPDF() {
    try {
        // Show loading
        const reportContent = document.querySelector('.report-content');
        const originalContent = reportContent.innerHTML;
        reportContent.innerHTML = `
            <div class="loading-spinner">
                <div class="spinner-border text-primary" role="status">
                    <span class="sr-only">Loading...</span>
                </div>
                <p>Menyiapkan laporan untuk di-export...</p>
            </div>
        `;
        
        // Get report data
        const period = document.getElementById('reportPeriod').value;
        const periodText = document.getElementById('reportPeriod').options[document.getElementById('reportPeriod').selectedIndex].text;
        
        const [services, customers, vehicles, mechanics] = await Promise.all([
            apiService.getServices(),
            apiService.getCustomers(),
            apiService.getVehicles(),
            apiService.getMechanics()
        ]);
        
        const filteredServices = filterServicesByPeriod(services, period);
        
        // Create HTML for PDF
        const htmlContent = `
            <!DOCTYPE html>
            <html>
                <head>
                    <title>Laporan Bengkel - ${periodText}</title>
                    <style>
                        body { font-family: Arial, sans-serif; margin: 20px; }
                        h1 { color: #333; text-align: center; }
                        h2 { color: #555; border-bottom: 1px solid #eee; padding-bottom: 10px; }
                        .summary-container { display: flex; justify-content: space-between; margin-bottom: 20px; }
                        .summary-card { background: #f8f9fa; border: 1px solid #ddd; border-radius: 5px; padding: 15px; text-align: center; width: 23%; }
                        .summary-card h3 { margin-top: 0; color: #333; }
                        .summary-card p { font-size: 24px; font-weight: bold; margin-bottom: 0; }
                        table { width: 100%; border-collapse: collapse; margin-top: 20px; }
                        th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
                        th { background-color: #f2f2f2; }
                        .status-badge { padding: 3px 8px; border-radius: 3px; font-size: 12px; }
                        .status-waiting { background-color: #fff3cd; color: #856404; }
                        .status-diagnosis { background-color: #cce5ff; color: #004085; }
                        .status-repair { background-color: #ffe8cc; color: #804d00; }
                        .status-completed { background-color: #d4edda; color: #155724; }
                        .chart-container { margin: 20px 0; height: 300px; }
                    </style>
                </head>
                <body>
                    <h1>Laporan Bengkel</h1>
                    <h2>Periode: ${periodText}</h2>
                    <p>Tanggal Generate: ${new Date().toLocaleDateString('id-ID')}</p>
                    
                    <div class="summary-container">
                        <div class="summary-card">
                            <h3>Total Layanan</h3>
                            <p>${filteredServices.length}</p>
                        </div>
                        <div class="summary-card">
                            <h3>Layanan Selesai</h3>
                            <p>${filteredServices.filter(s => s.status === 'completed').length}</p>
                        </div>
                        <div class="summary-card">
                            <h3>Total Pendapatan</h3>
                            <p>Rp ${filteredServices.reduce((sum, s) => sum + (s.cost || 0), 0).toLocaleString('id-ID')}</p>
                        </div>
                        <div class="summary-card">
                            <h3>Pelanggan Aktif</h3>
                            <p>${[...new Set(filteredServices.map(s => s.customerId))].length}</p>
                        </div>
                    </div>
                    
                    <h2>Detail Layanan</h2>
                    <table>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Tanggal</th>
                                <th>Pelanggan</th>
                                <th>Kendaraan</th>
                                <th>Keluhan</th>
                                <th>Status</th>
                                <th>Biaya</th>
                                <th>Mekanik</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${filteredServices.map(service => {
                                const customer = customers.find(c => c.id === service.customerId) || {};
                                const vehicle = vehicles.find(v => v.id === service.vehicleId) || {};
                                const mechanic = mechanics.find(m => m.id === service.mechanicId) || {};
                                
                                return `
                                    <tr>
                                        <td>SRV-${service.id.toString().padStart(4, '0')}</td>
                                        <td>${service.date}</td>
                                        <td>${customer.name || 'Unknown'}</td>
                                        <td>${vehicle.brand || ''} ${vehicle.model || ''} ${vehicle.licensePlate ? `(${vehicle.licensePlate})` : ''}</td>
                                        <td>${service.complaint.split('\n')[0]}</td>
                                        <td><span class="status-badge ${getStatusClass(service.status)}">${getStatusText(service.status)}</span></td>
                                        <td>Rp ${(service.cost || 0).toLocaleString('id-ID')}</td>
                                        <td>${mechanic.name || '-'}</td>
                                    </tr>
                                `;
                            }).join('')}
                        </tbody>
                    </table>
                </body>
            </html>
        `;
        
        // Restore original content
        reportContent.innerHTML = originalContent;
        
        // Open print dialog
        const printWindow = window.open('', '_blank');
        printWindow.document.write(htmlContent);
        printWindow.document.close();
        setTimeout(() => {
            printWindow.print();
            printWindow.close();
        }, 500);
        
    } catch (error) {
        console.error('Failed to export report:', error);
        alert('Gagal mengekspor laporan ke PDF');
    }
}

// Settings page
async function renderSettingsForm() {
    if (!document.getElementById('settingsForm')) return;
    
    try {
        const settings = await apiService.getSettings();
        const form = document.getElementById('settingsForm');
        form.companyName.value = settings.companyName || '';
        form.address.value = settings.address || '';
        form.phone.value = settings.phone || '';
        form.email.value = settings.email || '';
    } catch (error) {
        console.error('Failed to load settings:', error);
    }
}

async function saveSettings(e) {
    e.preventDefault();
    
    const form = e.target;
    const settings = {
        companyName: form.companyName.value,
        address: form.address.value,
        phone: form.phone.value,
        email: form.email.value
    };
    
    try {
        await apiService.updateSettings(settings);
        alert('Pengaturan berhasil disimpan');
    } catch (error) {
        console.error('Failed to save settings:', error);
        alert('Gagal menyimpan pengaturan');
    }
}

// Export and Import functions
async function exportData() {
    try {
        const data = await apiService.fetchData();
        const dataStr = JSON.stringify(data);
        const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
        
        const exportFileDefaultName = `autocare-backup-${new Date().toISOString().split('T')[0]}.json`;
        
        const linkElement = document.createElement('a');
        linkElement.setAttribute('href', dataUri);
        linkElement.setAttribute('download', exportFileDefaultName);
        linkElement.click();
    } catch (error) {
        console.error('Failed to export data:', error);
        alert('Gagal mengekspor data');
    }
}

function importData() {
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = '.json';
    
    fileInput.onchange = async e => {
        const file = e.target.files[0];
        const reader = new FileReader();
        
        reader.onload = async event => {
            try {
                const importedData = JSON.parse(event.target.result);
                
                if (confirm('Apakah Anda yakin ingin mengimpor data ini? Data saat ini akan diganti.')) {
                    await apiService.saveData(importedData);
                    alert('Data berhasil diimpor');
                    location.reload();
                }
            } catch (error) {
                console.error('Failed to import data:', error);
                alert('Gagal mengimpor data: Format file tidak valid');
            }
        };
        
        reader.readAsText(file);
    };
    
    fileInput.click();
}

// Make functions available globally
window.editCustomer = editCustomer;
window.deleteCustomer = deleteCustomer;
window.editVehicle = editVehicle;
window.deleteVehicle = deleteVehicle;
window.editService = editService;
window.deleteService = deleteService;
window.editMechanic = editMechanic;
window.deleteMechanic = deleteMechanic;
window.editInventoryItem = editInventoryItem;
window.deleteInventoryItem = deleteInventoryItem;
window.openNewCustomerModal = openNewCustomerModal;
window.openNewVehicleModal = openNewVehicleModal;
window.openNewServiceModal = openNewServiceModal;
window.openNewMechanicModal = openNewMechanicModal;
window.openNewInventoryModal = openNewInventoryModal;
window.exportData = exportData;
window.importData = importData;
window.closeModal = closeModal;
window.generateReport = generateReport;
window.exportReportToPDF = exportReportToPDF;