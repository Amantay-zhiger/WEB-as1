const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));

function getCategory(bmi) {
  if (bmi < 18.5) return { label: 'Underweight', cls: 'underweight' };
  if (bmi < 24.9) return { label: 'Normal weight', cls: 'normal' };
  if (bmi < 29.9) return { label: 'Overweight', cls: 'overweight' };
  return { label: 'Obese', cls: 'obese' };
}

function render(weight = '', height = '', messageHtml = '') {
  const html = fs.readFileSync(path.join(__dirname, 'views', 'index.html'), 'utf8');
  return html
    .replace('<!--WEIGHT-->', weight)
    .replace('<!--HEIGHT-->', height)
    .replace('<!--MESSAGE-->', messageHtml);
}

app.get('/', (req, res) => {
  res.send(render());
});

app.post('/calculate-bmi', (req, res) => {
  const w = Number(req.body.weight);
  const h = Number(req.body.height);

  if (!Number.isFinite(w) || !Number.isFinite(h) || w <= 0 || h <= 0) {
    const err = '<div class="box error">Weight and height must be positive numbers.</div>';
    return res.status(400).send(render(req.body.weight ?? '', req.body.height ?? '', err));
  }

  const bmi = Number((w / (h * h)).toFixed(2));
  const cat = getCategory(bmi);
  const resHtml = `
    <div class="box ${cat.cls}">
      <strong>BMI:</strong> ${bmi}<br />
      <strong>Category:</strong> ${cat.label}
    </div>
  `;

  res.send(render(w, h, resHtml));
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});