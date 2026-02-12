/**
 * Announcement banner component
 */
const AnnouncementBanner: React.FC = () => {
  return (
    <div>
      <p className="mb-2 py-3 md:py-4 text-center text-sm md:text-base bg-yellowGreen-600 text-gray-900">
        Want to learn how to build templates like this one? Visit{" "}
        <a href="https://www.meshprojukti.cloud/" className="font-semibold underline underline-offset-2 hover:text-gray-800 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-offset-2 focus:ring-offset-yellowGreen-600 rounded" target="_blank" rel="noopener noreferrer">Lumiro</a>
      </p>
    </div>
  );
};

export default AnnouncementBanner;