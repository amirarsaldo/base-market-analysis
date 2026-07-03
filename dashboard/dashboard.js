import sampleData from '../data/sample-market-data.json' assert { type: 'json' };

const app = document.getElementById('app');

if (app) {
  app.innerHTML = `
    <section>
      <h2>Sample Data Loaded</h2>
      <p>${sampleData.length} market records available.</p>
    </section>
  `;
}
