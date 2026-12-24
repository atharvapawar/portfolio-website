const certificates = [
  ['Full Stack Web Development with AWS', 'ITVedant Online', 'Professional training in web development and AWS fundamentals.', '/Certificates/Master in Full Stack Web Development with AWS.jpg'],
  ['Advanced Web Designing', 'ITVedant', 'Training in web interface development and JavaScript concepts.', '/Certificates/Advanced-Web-Designing-Certificate.jpg'],
  ['AWS Cloud Practitioner course certificate', 'ITVedant', 'Training provider certificate; not represented as an AWS-issued certification.', '/Certificates/AWS-Cloud-Practitioner-Certificate.jpg'],
  ['Angular course certificate', 'ITVedant', 'Framework training.', '/Certificates/Angular-Certificate.jpg']
];

export default function Certificates() {
  return (
    <section id="certificates" className="section-padding bg-white dark:bg-gray-900">
      <div className="container mx-auto">
        <header className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">Education & Training</h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">BCA · Tilak Maharashtra Vidyapeeth, Pune · 2022</p>
        </header>
        <div className="grid sm:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {certificates.map(([name,issuer,details,file]) => (
            <article key={name} className="rounded-2xl p-6 border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 shadow">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{name}</h3>
              <p className="text-sm font-medium text-blue-600 dark:text-blue-300 mt-2">{issuer}</p>
              <p className="mt-3 text-gray-600 dark:text-gray-300">{details}</p>
              <a href={file} target="_blank" rel="noopener noreferrer" className="inline-block mt-4 text-blue-600 dark:text-blue-300 hover:underline" aria-label={`View ${name} course certificate`}>View certificate</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
