import RecordManager from './RecordManager';

const fields = [
  { name: 'title', label: 'Project title' },
  { name: 'completion', label: 'Completion date', type: 'date', required: false },
  { name: 'description', label: 'Description', type: 'textarea', required: false }
];

function Project() {
  return (
    <main className="page-content">
      <h1>Projects</h1>
      <p>Explore my project portfolio. Administrators can add and manage entries.</p>
      <RecordManager endpoint="/api/projects" title="Projects" fields={fields} createLabel="Add project" />
    </main>
  );
}

export default Project;
