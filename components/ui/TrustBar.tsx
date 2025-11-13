export default function TrustBar() {
  const crms = ['HubSpot', 'Pipedrive', 'RD Station', 'Salesforce'];

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-4 border-t border-gray-200">
      <div className="flex items-center gap-2 text-sm text-gray-600">
        <span className="text-lg">🛡️</span>
        <span className="font-medium">Integra com:</span>
      </div>
      <div className="flex flex-wrap items-center gap-4">
        {crms.map((crm) => (
          <div
            key={crm}
            className="px-4 py-2 bg-gray-50 rounded-lg border border-gray-200 text-sm font-medium text-gray-700"
          >
            {crm}
          </div>
        ))}
      </div>
    </div>
  );
}

