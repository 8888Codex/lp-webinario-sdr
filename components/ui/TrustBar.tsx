export default function TrustBar() {
  const crms = ['HubSpot', 'Pipedrive', 'RD Station', 'Salesforce'];

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-6 border-t border-gray-200">
      <div className="flex items-center gap-2 text-sm text-gray-700">
        <span className="text-xl">🛡️</span>
        <span className="font-semibold">Integra com:</span>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        {crms.map((crm) => (
          <div
            key={crm}
            className="px-4 py-2 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 shadow-sm hover:shadow-md transition-shadow duration-200 hover:border-gray-300"
          >
            {crm}
          </div>
        ))}
      </div>
    </div>
  );
}

