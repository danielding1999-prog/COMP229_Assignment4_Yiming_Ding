import RecordManager from './RecordManager';

const fields = [
  { name: 'title', label: 'Qualification or program' },
  { name: 'institution', label: 'Institution' },
  { name: 'completion', label: 'Completion date', type: 'date', required: false },
  { name: 'description', label: 'Description', type: 'textarea', required: false }
];

function Education() {
  return (
    <main className="page-content">
      <h1>Education &amp; Qualifications</h1>
      <p>Browse my education and qualifications. Administrators can add and manage entries.</p>
      <RecordManager endpoint="/api/educations" title="Education" fields={fields} createLabel="Add education" />
    </main>
  );
}

export default Education;
