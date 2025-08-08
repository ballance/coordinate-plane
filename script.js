class CoordinatePlane {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.width = this.canvas.width;
        this.height = this.canvas.height;
        this.gridSize = 30;
        this.centerX = this.width / 2;
        this.centerY = this.height / 2;
        this.showGridNumbers = true;
        this.points = [];
        
        this.init();
    }
    
    init() {
        this.drawGrid();
        this.setupEventListeners();
    }
    
    drawGrid() {
        this.ctx.clearRect(0, 0, this.width, this.height);
        this.ctx.strokeStyle = '#ddd';
        this.ctx.lineWidth = 1;
        
        // Draw vertical grid lines
        for (let x = 0; x <= this.width; x += this.gridSize) {
            this.ctx.beginPath();
            this.ctx.moveTo(x, 0);
            this.ctx.lineTo(x, this.height);
            this.ctx.stroke();
        }
        
        // Draw horizontal grid lines
        for (let y = 0; y <= this.height; y += this.gridSize) {
            this.ctx.beginPath();
            this.ctx.moveTo(0, y);
            this.ctx.lineTo(this.width, y);
            this.ctx.stroke();
        }
        
        // Draw main axes
        this.ctx.strokeStyle = '#333';
        this.ctx.lineWidth = 2;
        
        // X-axis
        this.ctx.beginPath();
        this.ctx.moveTo(0, this.centerY);
        this.ctx.lineTo(this.width, this.centerY);
        this.ctx.stroke();
        
        // Y-axis
        this.ctx.beginPath();
        this.ctx.moveTo(this.centerX, 0);
        this.ctx.lineTo(this.centerX, this.height);
        this.ctx.stroke();
        
        // Draw axis labels and numbers
        this.drawAxisLabels();
        
        // Redraw any existing points
        this.redrawPoints();
    }
    
    drawAxisLabels() {
        this.ctx.fillStyle = '#333';
        this.ctx.font = '14px Arial';
        this.ctx.textAlign = 'center';
        
        if (this.showGridNumbers) {
            // X-axis numbers
            for (let i = -10; i <= 10; i++) {
                if (i !== 0) {
                    const x = this.centerX + i * this.gridSize;
                    this.ctx.fillText(i.toString(), x, this.centerY + 20);
                }
            }
            
            // Y-axis numbers
            this.ctx.textAlign = 'right';
            for (let i = -10; i <= 10; i++) {
                if (i !== 0) {
                    const y = this.centerY - i * this.gridSize;
                    this.ctx.fillText(i.toString(), this.centerX - 10, y + 5);
                }
            }
        }
        
        // Axis labels
        this.ctx.fillStyle = '#4CAF50';
        this.ctx.font = 'bold 16px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillText('x-axis', this.width - 30, this.centerY - 10);
        this.ctx.save();
        this.ctx.translate(this.centerX + 15, 20);
        this.ctx.rotate(-Math.PI / 2);
        this.ctx.fillText('y-axis', 0, 0);
        this.ctx.restore();
        
        // Origin label
        this.ctx.fillStyle = '#333';
        this.ctx.font = '12px Arial';
        this.ctx.fillText('0', this.centerX - 15, this.centerY + 15);
    }
    
    setupEventListeners() {
        this.canvas.addEventListener('click', (e) => {
            const rect = this.canvas.getBoundingClientRect();
            const canvasX = e.clientX - rect.left;
            const canvasY = e.clientY - rect.top;
            
            const gridX = Math.round((canvasX - this.centerX) / this.gridSize);
            const gridY = Math.round((this.centerY - canvasY) / this.gridSize);
            
            this.addPoint(gridX, gridY);
            this.updateCoordinateDisplay(gridX, gridY);
        });
        
        this.canvas.addEventListener('mousemove', (e) => {
            const rect = this.canvas.getBoundingClientRect();
            const canvasX = e.clientX - rect.left;
            const canvasY = e.clientY - rect.top;
            
            const gridX = Math.round((canvasX - this.centerX) / this.gridSize);
            const gridY = Math.round((this.centerY - canvasY) / this.gridSize);
            
            this.updateCoordinateDisplay(gridX, gridY, true);
        });
    }
    
    addPoint(x, y) {
        const point = { x, y };
        this.points.push(point);
        this.drawPoint(x, y);
    }
    
    drawPoint(x, y) {
        const canvasX = this.centerX + x * this.gridSize;
        const canvasY = this.centerY - y * this.gridSize;
        
        this.ctx.fillStyle = '#FF5722';
        this.ctx.beginPath();
        this.ctx.arc(canvasX, canvasY, 6, 0, 2 * Math.PI);
        this.ctx.fill();
        
        // Draw coordinate label next to point
        this.ctx.fillStyle = '#FF5722';
        this.ctx.font = 'bold 12px Arial';
        this.ctx.textAlign = 'left';
        this.ctx.fillText(`(${x}, ${y})`, canvasX + 10, canvasY - 10);
    }
    
    redrawPoints() {
        this.points.forEach(point => {
            this.drawPoint(point.x, point.y);
        });
    }
    
    clearPoints() {
        this.points = [];
        this.drawGrid();
    }
    
    toggleGridNumbers() {
        this.showGridNumbers = !this.showGridNumbers;
        this.drawGrid();
    }
    
    updateCoordinateDisplay(x, y, isHover = false) {
        const coordinatesDisplay = document.getElementById('current-coordinates');
        if (isHover) {
            coordinatesDisplay.style.opacity = '0.7';
            coordinatesDisplay.textContent = `(${x}, ${y})`;
        } else {
            coordinatesDisplay.style.opacity = '1';
            coordinatesDisplay.textContent = `(${x}, ${y})`;
        }
    }
}

// Initialize the coordinate plane
const coordinatePlane = new CoordinatePlane('coordinateCanvas');

// Setup button event listeners
document.getElementById('clearBtn').addEventListener('click', () => {
    coordinatePlane.clearPoints();
});

document.getElementById('showGridBtn').addEventListener('click', () => {
    coordinatePlane.toggleGridNumbers();
});