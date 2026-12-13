export default {
  guide: [
    {type: 'category', label: 'Getting started', items: ['index', 'installation', 'starter-kits', 'upgrades']},
    {type: 'category', label: 'Application architecture', items: ['application-lifecycle', 'configuration']},
    {type: 'category', label: 'HTTP fundamentals', items: ['routing', 'middleware', 'requests', 'responses', 'validation', 'localization']},
    {type: 'category', label: 'Security and identity', items: [
      'sessions', 'csrf', 'session-authentication', 'authorization', 'account-recovery',
      'email-verification', 'api-tokens', 'oauth', 'hashing', 'encryption', 'rate-limiting',
    ]},
    {type: 'category', label: 'Database', items: [
      'database-connections', 'transactions', 'queries', 'relationships', 'api-resources',
      'migrations', 'seeding', 'factories', 'mongodb',
    ]},
    {type: 'category', label: 'Application services', items: [
      'cache', 'redis', 'search', 'storage', 'images', 'mail', 'notifications', 'http-client',
      'ecosystem-integrations',
    ]},
    {type: 'category', label: 'Background work and real-time', items: [
      'events', 'request-context', 'queues', 'queue-workers', 'scheduling',
      'workflows', 'concurrency', 'processes', 'broadcasting',
    ]},
    {type: 'category', label: 'Commands and extensibility', items: [
      'commands', 'prompts', 'generators', 'package-extensions', 'collections', 'strings',
    ]},
    {type: 'category', label: 'Testing and operations', items: [
      'testing', 'deployment', 'errors', 'logging', 'observability',
    ]},
    {type: 'category', label: 'AI', items: ['ai-models', 'ai-agents', 'mcp', 'ai-development']},
    {type: 'category', label: 'Frontend', items: ['server-rendered-views', 'inertia', 'assets']},
  ],
};
