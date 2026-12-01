export interface NavChapter {
  id: string;
  number: string;
  label: string;
}

export interface HeroCodeTab {
  id: string;
  filename: string;
  language: 'csharp' | 'sql';
  badge: string;
  endpoint: string;
  status: string;
  latency: string;
  code: string;
}

export interface MetricItem {
  value: number;
  suffix: string;
  label: string;
  detail: string;
}

export interface EngineeringPillar {
  title: string;
  tag: string;
  description: string;
  iconName: 'database' | 'layers' | 'shield' | 'activity';
}

export type TechCategory =
  | 'All'
  | 'Core Backend'
  | 'Data & ORMs'
  | 'Cloud & Architecture'
  | 'Security & Observability'
  | 'Tooling & Ecosystem';

export interface TechItem {
  name: string;
  category: Exclude<TechCategory, 'All'>;
  tier: 'Core' | 'Daily Driver' | 'Production' | 'Supporting';
  summary: string;
}

export interface PipelineStage {
  id: string;
  step: string;
  title: string;
  layer: string;
  latencyMs: string;
  summary: string;
  patterns: string[];
  snippetTitle: string;
  snippet: string;
}

export interface ExperienceRole {
  step: string;
  role: string;
  company: string;
  employmentType: string;
  period: string;
  location: string;
  focus: string;
  summary: string;
  highlights?: string[];
  stack: string[];
}

export interface EducationItem {
  degree: string;
  field: string;
  institution: string;
  period: string;
  location: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  issuedDate: string;
  score: string;
  credentialUrl: string;
}

export interface LanguageItem {
  language: string;
  level: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  kind: 'flagship' | 'production' | 'companion' | 'blueprint';
  description: string;
  highlights: string[];
  stack: string[];
  repoUrl?: string;
  ctaLabel: string;
  architectureFlow?: string[];
  metrics?: { label: string; value: string }[];
}

export const PROFILE = {
  name: 'Anuar Abutook',
  shortLogo: 'A',
  role: 'IT Engineer · Backend Developer',
  headlinePrefix: 'Engineering Resilient',
  headlineAccent: 'C# & .NET Backends',
  tagline:
    'IT Engineer with 4+ years of backend experience architecting high-scale ASP.NET Core APIs, hybrid Entity Framework Core + Dapper data layers, and production systems across SQL Server, MySQL, MongoDB, Microsoft Azure, Docker, and SignalR.',
  location: 'Venezuela · Remote Worldwide',
  availability: 'Available for Backend .NET Roles',
  email: 'anuarabutook@gmail.com',
  secondaryEmail: 'awalid@hotmail.es',
  github: 'https://github.com/anuark22',
  linkedin: 'https://www.linkedin.com/in/anuarabutook/',
} as const;

export const NAV_CHAPTERS: readonly NavChapter[] = [
  { id: 'hero', number: '01', label: 'Overview' },
  { id: 'about', number: '02', label: 'About' },
  { id: 'stack', number: '03', label: 'Stack' },
  { id: 'architecture', number: '04', label: 'Pipeline' },
  { id: 'experience', number: '05', label: 'Journey' },
  { id: 'projects', number: '06', label: 'Projects' },
  { id: 'contact', number: '07', label: 'Contact' },
] as const;

export const HERO_CAPABILITIES = [
  'C# / .NET 8',
  'EF Core & Dapper',
  'SQL Server · MySQL · MongoDB',
  'Azure & Docker',
] as const;

export const HERO_CODE_TABS: readonly HeroCodeTab[] = [
  {
    id: 'endpoint',
    filename: 'ApiEndpoint.cs',
    language: 'csharp',
    badge: 'ASP.NET Core 8',
    endpoint: 'GET /api/mangas/catalog',
    status: '200 OK · Brotli',
    latency: '8.4 ms',
    code: `[ApiController]
[Route("api/[controller]")]
public sealed class MangasController : ControllerBase
{
    private readonly IMangasService _mangas;

    public MangasController(IMangasService mangas)
        => _mangas = mangas;

    [HttpGet("catalog")]
    [JwtAuthorize]
    public async Task<IActionResult> GetCatalog(
        [FromQuery] CatalogFilterDto filter,
        CancellationToken ct)
    {
        var result = await _mangas.GetPagedCatalogAsync(filter, ct);
        return Ok(ApiResponse.Success(result));
    }
}`,
  },
  {
    id: 'dapper',
    filename: 'DapperQuery.sql',
    language: 'sql',
    badge: 'T-SQL · Stored Proc',
    endpoint: 'EXEC dbo.sp_GetCatalogPaged',
    status: 'Indexed Seek',
    latency: '3.1 ms',
    code: `CREATE OR ALTER PROCEDURE dbo.sp_GetCatalogPaged
    @GenreId INT = NULL,
    @Page INT = 1,
    @PageSize INT = 24
AS
BEGIN
    SET NOCOUNT ON;

    SELECT m.Id, m.Title, m.Slug, m.Rating, m.UpdatedAt
    FROM dbo.Mangas AS m WITH (NOLOCK)
    WHERE (@GenreId IS NULL OR EXISTS (
        SELECT 1 FROM dbo.MangaGenres mg
        WHERE mg.MangaId = m.Id AND mg.GenreId = @GenreId
    ))
    ORDER BY m.UpdatedAt DESC
    OFFSET (@Page - 1) * @PageSize ROWS
    FETCH NEXT @PageSize ROWS ONLY;
END;`,
  },
  {
    id: 'efcore',
    filename: 'EfCoreService.cs',
    language: 'csharp',
    badge: 'EF Core + Dapper',
    endpoint: 'UnitOfWork.CommitAsync()',
    status: 'ACID Committed',
    latency: '11.2 ms',
    code: `public async Task<Response<ChapterDto>> PublishChapterAsync(
    PublishChapterRequest request,
    CancellationToken ct)
{
    await using var tx = await _db.Database.BeginTransactionAsync(ct);

    var chapter = new MangaChapter(request.MangaId, request.Number);
    await _db.MangaChapters.AddAsync(chapter, ct);
    await _db.SaveChangesAsync(ct);

    await _audit.RecordAsync("CHAPTER_PUBLISHED", chapter.Id, ct);
    await tx.CommitAsync(ct);

    await _hub.Clients.Group($"manga-{request.MangaId}")
        .SendAsync("ChapterReleased", chapter.Id, ct);

    return Response<ChapterDto>.Ok(chapter.ToDto());
}`,
  },
];

export const METRICS: readonly MetricItem[] = [
  {
    value: 4,
    suffix: '+',
    label: 'Years Backend Focus',
    detail: 'C#, .NET, and high-scale REST API design',
  },
  {
    value: 3,
    suffix: '',
    label: 'Database Engines',
    detail: 'SQL Server, MySQL & MongoDB in production',
  },
  {
    value: 18,
    suffix: '+',
    label: 'REST Controllers',
    detail: 'Modular domain boundaries in MangaProjectApi',
  },
  {
    value: 22,
    suffix: '+',
    label: 'Scoped Services',
    detail: 'Interface-driven Dependency Injection',
  },
];

export const ENGINEERING_PILLARS: readonly EngineeringPillar[] = [
  {
    title: 'Hybrid Data Engineering',
    tag: 'EF Core + Dapper',
    description:
      'Pairing Entity Framework Core for clean domain state transitions and transactional integrity with Dapper and stored procedures on latency-critical read paths.',
    iconName: 'database',
  },
  {
    title: 'Clean Layered Services',
    tag: 'SOLID & DI',
    description:
      'Thin controllers delegating to interface-backed scoped services, explicit DTO contracts, and clear separation across API, Domain, and Persistence layers.',
    iconName: 'layers',
  },
  {
    title: 'Security by Default',
    tag: 'JWT · RBAC · Hashing',
    description:
      'Custom JWT validation middleware, WebSocket token handshakes for SignalR hubs, BCrypt credential hashing, anti-spam throttling, and granular role checks.',
    iconName: 'shield',
  },
  {
    title: 'Cloud & Production Ops',
    tag: 'Azure · Docker · Telemetry',
    description:
      'Deploying .NET workloads to Microsoft Azure App Service, Virtual Machines, and SQL Managed Instances alongside Docker, Sentry profiling, and NLog diagnostics.',
    iconName: 'activity',
  },
];

export const TECH_CATEGORIES: readonly TechCategory[] = [
  'All',
  'Core Backend',
  'Data & ORMs',
  'Cloud & Architecture',
  'Security & Observability',
  'Tooling & Ecosystem',
];

export const TECH_STACK: readonly TechItem[] = [
  {
    name: 'C# (Modern .NET)',
    category: 'Core Backend',
    tier: 'Core',
    summary: 'Async/await pipelines, pattern matching, generics, records, and clean OOP design.',
  },
  {
    name: '.NET 8 / ASP.NET Core',
    category: 'Core Backend',
    tier: 'Core',
    summary: 'RESTful Web APIs, custom middleware, response compression, and hosted services.',
  },
  {
    name: 'High-Scale REST APIs',
    category: 'Core Backend',
    tier: 'Core',
    summary: 'Predictable HTTP contracts, pagination, integrations, and resilient error handling.',
  },
  {
    name: 'LINQ & Dependency Injection',
    category: 'Core Backend',
    tier: 'Daily Driver',
    summary: 'Scoped/Singleton lifetimes, interface-first registration, and deferred query flows.',
  },
  {
    name: 'Node.js',
    category: 'Core Backend',
    tier: 'Supporting',
    summary: 'JavaScript backend scripting, tooling pipelines, and lightweight companion services.',
  },
  {
    name: 'Entity Framework Core',
    category: 'Data & ORMs',
    tier: 'Core',
    summary: 'DbContext modeling, migrations, change tracking, transactions, and AsNoTracking reads.',
  },
  {
    name: 'Dapper & Dapper.Mapper',
    category: 'Data & ORMs',
    tier: 'Core',
    summary: 'Zero-overhead micro-ORM queries, multi-mapping, and parameterized stored procedures.',
  },
  {
    name: 'SQL Server & T-SQL',
    category: 'Data & ORMs',
    tier: 'Core',
    summary: 'Schema normalization, indexing strategies, CTEs, pagination, and query tuning.',
  },
  {
    name: 'Stored Procedures',
    category: 'Data & ORMs',
    tier: 'Production',
    summary: 'Encapsulated database business logic, security boundaries, and deterministic plans.',
  },
  {
    name: 'MySQL',
    category: 'Data & ORMs',
    tier: 'Core',
    summary: 'Relational schema design, stored routines, and performant transactional workloads.',
  },
  {
    name: 'MongoDB',
    category: 'Data & ORMs',
    tier: 'Production',
    summary: 'Document modeling, flexible aggregations, and non-relational storage integration.',
  },
  {
    name: 'Microsoft Azure (App Service & VMs)',
    category: 'Cloud & Architecture',
    tier: 'Production',
    summary: 'Cloud hosting, environment configuration, and managed deployment of .NET web APIs.',
  },
  {
    name: 'Azure SQL Managed Instances',
    category: 'Cloud & Architecture',
    tier: 'Production',
    summary: 'Managed relational cloud instances supporting SQL Server databases and stored routines.',
  },
  {
    name: 'Docker',
    category: 'Cloud & Architecture',
    tier: 'Production',
    summary: 'Containerizing .NET services and database dependencies for reproducible environments.',
  },
  {
    name: 'SignalR (WebSockets)',
    category: 'Cloud & Architecture',
    tier: 'Production',
    summary: 'Bi-directional live chat hubs with JWT query-string token authentication.',
  },
  {
    name: 'Clean Layered Architecture',
    category: 'Cloud & Architecture',
    tier: 'Core',
    summary: 'Decoupled Controllers, Services, Models, and DB script projects for maintainability.',
  },
  {
    name: 'JWT Bearer & Custom Middleware',
    category: 'Security & Observability',
    tier: 'Core',
    summary: 'Stateless claims validation, custom attribute guards, and exception sanitization.',
  },
  {
    name: 'BCrypt & Anti-Spam Controls',
    category: 'Security & Observability',
    tier: 'Production',
    summary: 'Adaptive password hashing, role-based access control, and abuse-mitigation services.',
  },
  {
    name: 'Sentry & NLog',
    category: 'Security & Observability',
    tier: 'Production',
    summary: 'Runtime profiling, structured error capture, and asynchronous log handlers.',
  },
  {
    name: 'Audit Logging',
    category: 'Security & Observability',
    tier: 'Production',
    summary: 'Persistent audit trails for critical mutations, moderation actions, and security events.',
  },
  {
    name: 'Swagger / OpenAPI & Postman',
    category: 'Tooling & Ecosystem',
    tier: 'Daily Driver',
    summary: 'Interactive Bearer API docs, contract testing, and automated endpoint verification.',
  },
  {
    name: 'Git & GitHub',
    category: 'Tooling & Ecosystem',
    tier: 'Daily Driver',
    summary: 'Branch workflows, clean commit history, and GitHub Actions deployment pipelines.',
  },
  {
    name: 'React & TypeScript',
    category: 'Tooling & Ecosystem',
    tier: 'Supporting',
    summary: 'API-first consumer fluency shaped by earlier frontend work and full-stack integration.',
  },
  {
    name: 'Shopify & SkiaSharp Integrations',
    category: 'Tooling & Ecosystem',
    tier: 'Supporting',
    summary: 'E-commerce storefront integrations alongside server-side WebP imaging and QR generation.',
  },
];

export const PIPELINE_STAGES: readonly PipelineStage[] = [
  {
    id: 'edge',
    step: '01',
    title: 'Ingress & Compression',
    layer: 'Kestrel / Reverse Proxy',
    latencyMs: '0.6 ms',
    summary:
      'Incoming HTTPS traffic passes through forwarded-header normalization, CORS policy validation, and Brotli compression before entering application middleware.',
    patterns: ['ForwardedHeaders', 'BrotliCompression', 'CORS Policy'],
    snippetTitle: 'Startup.Compression.cs',
    snippet: `app.UseForwardedHeaders(new ForwardedHeadersOptions
{
    ForwardedHeaders = ForwardedHeaders.XForwardedFor
                     | ForwardedHeaders.XForwardedProto
});

app.UseHttpsRedirection();
app.UseResponseCompression();`,
  },
  {
    id: 'security',
    step: '02',
    title: 'JWT & Exception Middleware',
    layer: 'Security Pipeline',
    latencyMs: '1.1 ms',
    summary:
      'Custom JwtMiddleware extracts bearer tokens (including WebSocket query tokens for SignalR), populates user context, and shields clients from unhandled stack traces.',
    patterns: ['JwtBearerEvents', 'Custom Middleware', 'Error Sanitization'],
    snippetTitle: 'JwtPipeline.cs',
    snippet: `options.Events = new JwtBearerEvents
{
    OnMessageReceived = ctx =>
    {
        var token = ctx.Request.Query["access_token"];
        if (!string.IsNullOrEmpty(token) &&
            ctx.HttpContext.Request.Path.StartsWithSegments("/hubs/chat"))
        {
            ctx.Token = token;
        }
        return Task.CompletedTask;
    }
};`,
  },
  {
    id: 'routing',
    step: '03',
    title: 'Controllers & SignalR Hubs',
    layer: 'Presentation Boundary',
    latencyMs: '0.9 ms',
    summary:
      'REST controllers validate payloads via model binding and Swagger-documented DTOs while LiveChatHub orchestrates real-time WebSocket broadcasts.',
    patterns: ['Thin Controllers', 'SignalR Hubs', 'Attribute Guards'],
    snippetTitle: 'HubAndController.cs',
    snippet: `app.UseEndpoints(endpoints =>
{
    endpoints.MapControllers();
    endpoints.MapHub<LiveChatHub>("/hubs/chat");
});`,
  },
  {
    id: 'services',
    step: '04',
    title: 'Scoped Domain Services',
    layer: 'Business Logic Layer',
    latencyMs: '2.4 ms',
    summary:
      'Interface-driven scoped services encapsulate authorization rules, anti-spam checks, WebP media processing via SkiaSharp, and clean domain responses.',
    patterns: ['Interface Contracts', 'Scoped DI', 'AntiSpam Guard'],
    snippetTitle: 'ServiceRegistration.cs',
    snippet: `services.AddScoped<IJwtService, JwtService>();
services.AddScoped<IMangasService, MangasService>();
services.AddScoped<IAuditLogService, AuditLogService>();
services.AddScoped<IImageStorageService, ImageStorageService>();
services.AddSingleton<IAntiSpamService, AntiSpamService>();`,
  },
  {
    id: 'data',
    step: '05',
    title: 'Hybrid EF Core + Dapper',
    layer: 'Data Access Layer',
    latencyMs: '3.2 ms',
    summary:
      'EF Core manages transactional state mutations and schema consistency, while Dapper executes low-latency stored procedures and multi-mapped catalog reads.',
    patterns: ['EF Core Transactions', 'Dapper QueryAsync', 'Stored Procedures'],
    snippetTitle: 'HybridRepository.cs',
    snippet: `public async Task<IEnumerable<MangaDto>> SearchAsync(string term)
{
    using var conn = new SqlConnection(_connectionString);
    return await conn.QueryAsync<MangaDto>(
        "dbo.sp_SearchMangas",
        new { SearchTerm = term },
        commandType: CommandType.StoredProcedure);
}`,
  },
  {
    id: 'observability',
    step: '06',
    title: 'SQL Server & Telemetry',
    layer: 'Persistence & Ops',
    latencyMs: '1.2 ms',
    summary:
      'Parameterized queries commit cleanly to SQL Server while NLog, AuditLogs, and Sentry capture performance traces and structured diagnostics.',
    patterns: ['SQL Server', 'AuditLogs', 'Sentry + NLog'],
    snippetTitle: 'TelemetryHandler.cs',
    snippet: `var logHandler = context.RequestServices.GetRequiredService<ILogHandler>();
await logHandler.WriteErrorAsync(exception);

context.Response.StatusCode = StatusCodes.Status500InternalServerError;
await context.Response.WriteAsJsonAsync(new
{
    StatusCode = 500,
    Message = "An unexpected error occurred"
});`,
  },
];

export const EXPERIENCE_ROLES: readonly ExperienceRole[] = [
  {
    step: '01 · Current Role',
    role: 'Backend Developer',
    company: 'Alutel Mobility',
    employmentType: 'Full-time',
    period: 'Mar 2026 – Present',
    location: 'Venezuela · Remote',
    focus: 'C# · .NET · Backend Services',
    summary:
      'Designing and maintaining reliable backend services and RESTful APIs in C#/.NET for remote-first mobility software workflows.',
    stack: ['C#', '.NET', 'ASP.NET Core', 'SQL Server', 'REST APIs'],
  },
  {
    step: '02 · 3+ Years',
    role: 'Backend Developer',
    company: 'Alianza Capitales',
    employmentType: 'Full-time',
    period: 'Mar 2023 – Mar 2026',
    location: 'Costa Rica · Remote',
    focus: 'C# · Dapper · SQL Server · Stored Procedures',
    summary:
      "Built business-critical backend platforms for a venture capital portfolio (Special Ticket, El Empleo, Yuplon, Nexus), notably cooperating in developing Yuplon's backend from scratch.",
    highlights: [
      "Architected and implemented Yuplon's backend from scratch for high availability and scale.",
      'Used Dapper micro-ORM to map and optimize all database requests cleanly.',
      'Authored SQL Server Stored Procedures encapsulating business logic for security and speed.',
      'Delivered API integrations and structured data management workflows.',
    ],
    stack: ['C#', '.NET', 'Dapper', 'SQL Server', 'Stored Procedures', 'MySQL'],
  },
  {
    step: '03 · End-to-End Consulting',
    role: 'Web & Backend Developer',
    company: 'Independent / Freelance',
    employmentType: 'Self-employed',
    period: 'Dec 2019 – Present',
    location: 'Remote',
    focus: 'C# · Entity Framework · Azure · Docker · React.js',
    summary:
      'Delivered end-to-end backend and full-stack web applications—combining scalable C# / Entity Framework APIs with cloud deployment on Azure and responsive React interfaces.',
    highlights: [
      'Collaborated on CobSoft LMS (2024–Present), a telecom vendor learning management system built with C# and Entity Framework featuring dynamic forms and automated workflows.',
      'Developed MangaProjectApi (.NET 8 + Dapper + SignalR) paired with the MangaSite React client.',
      'Managed cloud and container deployments across Microsoft Azure, Docker, SQL Server, MySQL, and MongoDB.',
    ],
    stack: [
      'C# / .NET',
      'Entity Framework',
      'Microsoft Azure',
      'MongoDB',
      'Docker',
      'React.js',
    ],
  },
];

export const EDUCATION: EducationItem = {
  degree: 'Computer Science Engineering',
  field: 'IT Engineering & Systems',
  institution: 'Universidad Politécnica Territorial de Falcón "Alonso Gamero"',
  period: '2012 – 2019',
  location: 'Falcón, Venezuela',
};

export const CERTIFICATIONS: readonly CertificationItem[] = [
  {
    title: 'EF SET English Certificate — B2 Upper Intermediate',
    issuer: 'EF SET',
    issuedDate: 'May 2022',
    score: '55 / 100',
    credentialUrl: 'https://www.efset.org/cert/rQYkN3',
  },
];

export const LANGUAGES: readonly LanguageItem[] = [
  {
    language: 'Spanish',
    level: 'Native Fluency',
  },
  {
    language: 'English',
    level: 'B2 Upper Intermediate (EF SET 55/100)',
  },
];

export const PROJECTS: readonly ProjectItem[] = [
  {
    id: 'manga-project-api',
    title: 'MangaProjectApi',
    subtitle: 'Flagship .NET 8 Backend Platform',
    kind: 'flagship',
    description:
      'Production-oriented ASP.NET Core 8 Web API organized into clean multi-project layers (API, Services, Models, and SQL Database project). Handles user auth, catalog search, chapters, community forums, live WebSocket chat, image processing, and full auditability.',
    highlights: [
      '18+ REST Controllers & 22+ interface-driven scoped services with DI',
      'Dapper + Dapper.Mapper backed by 20+ SQL Server tables & stored procedures',
      'SignalR LiveChatHub (/hubs/chat) authenticated via JWT query-string handshake',
      'Custom JwtMiddleware, BCrypt hashing, AntiSpamService, SkiaSharp WebP & Brotli',
      'Integrated Sentry profiling, NLog error handlers, and Swagger JWT Bearer UI',
    ],
    stack: [
      'C# / .NET 8',
      'ASP.NET Core',
      'Dapper',
      'SQL Server',
      'SignalR',
      'JWT Bearer',
      'Sentry & NLog',
      'SkiaSharp',
    ],
    repoUrl: 'https://github.com/anuark22/MangaProjectApi',
    ctaLabel: 'View Repository on GitHub',
    architectureFlow: [
      'React Client / WebSockets',
      'JWT Middleware + Brotli',
      '18+ Controllers & SignalR Hub',
      '22+ Scoped Services',
      'Dapper + Stored Procedures',
      'SQL Server (20+ Tables)',
    ],
    metrics: [
      { label: 'Controllers', value: '18+' },
      { label: 'Domain Services', value: '22+' },
      { label: 'SQL Tables', value: '20+' },
      { label: 'Runtime', value: '.NET 8' },
    ],
  },
  {
    id: 'yuplon-backend',
    title: 'Yuplon Backend Platform',
    subtitle: 'Production System · Built from Scratch @ Alianza Capitales',
    kind: 'production',
    description:
      "Cooperated in building Yuplon's backend architecture from the ground up at Alianza Capitales—delivering high-performance SQL Server data access, stored procedures, and third-party API integrations.",
    highlights: [
      'Architected a scalable C#/.NET backend foundation from scratch',
      'Mapped and optimized database requests using Dapper micro-ORM',
      'Encoded core business rules in SQL Server Stored Procedures for speed and security',
    ],
    stack: ['C# / .NET', 'Dapper', 'SQL Server', 'Stored Procedures', 'REST APIs'],
    ctaLabel: 'Commercial Production System',
  },
  {
    id: 'cobsoft-lms',
    title: 'CobSoft LMS',
    subtitle: 'Telecom Vendor LMS · 2024 – Present',
    kind: 'production',
    description:
      'Collaborated in developing a Learning Management System tailored for telecom vendors—powering dynamic forms, automated operational workflows, and scalable C# / Entity Framework REST APIs.',
    highlights: [
      'Designed RESTful server-side endpoints with C# and Entity Framework',
      'Implemented dynamic form schemas and automated vendor onboarding workflows',
    ],
    stack: ['C#', 'Entity Framework', 'RESTful APIs', 'SQL Server', 'Workflows'],
    ctaLabel: 'Commercial Production System',
  },
  {
    id: 'manga-site',
    title: 'Manga Site Client',
    subtitle: 'Real-Time React + SignalR Companion',
    kind: 'companion',
    description:
      'Modern React + Vite companion web client built to consume MangaProjectApi endpoints over Axios and connect seamlessly to live SignalR chat hubs—demonstrating clean end-to-end API contract design.',
    highlights: [
      'Typed API consumption with Axios interceptors and JWT auth flows',
      'Real-time bidirectional messaging via @microsoft/signalr',
    ],
    stack: ['React', 'Vite', 'SignalR Client', 'Axios', 'REST Integration'],
    repoUrl: 'https://github.com/anuark22/manga-site',
    ctaLabel: 'Explore Frontend Client',
  },
  {
    id: 'hybrid-orm-blueprint',
    title: 'EF Core + Dapper Hybrid Pattern',
    subtitle: 'Architecture Blueprint',
    kind: 'blueprint',
    description:
      'Interactive engineering reference showing how I pair Entity Framework Core for safe transactional writes (as used in CobSoft LMS) with Dapper for high-throughput reads (as used in Yuplon & MangaProjectApi).',
    highlights: [
      'Use EF Core where change tracking, domain invariants, and migrations shine',
      'Switch to Dapper + stored procedures on hot read endpoints and reporting',
    ],
    stack: ['Entity Framework Core', 'Dapper', 'SQL Server', 'Unit of Work'],
    ctaLabel: 'Inspect Code Blueprint',
  },
];

export const HYBRID_BLUEPRINT_CODE = {
  efCoreTitle: 'OrderWriteService.cs (EF Core Transactional Write)',
  efCoreCode: `public sealed class OrderWriteService : IOrderWriteService
{
    private readonly AppDbContext _db;

    public OrderWriteService(AppDbContext db) => _db = db;

    public async Task<Guid> CreateOrderAsync(CreateOrderDto dto, CancellationToken ct)
    {
        await using var tx = await _db.Database.BeginTransactionAsync(ct);

        var order = Order.Create(dto.UserId, dto.Items);
        await _db.Orders.AddAsync(order, ct);
        await _db.SaveChangesAsync(ct);

        await tx.CommitAsync(ct);
        return order.Id;
    }
}`,
  dapperTitle: 'OrderReadRepository.cs (Dapper High-Speed Read)',
  dapperCode: `public sealed class OrderReadRepository : IOrderReadRepository
{
    private readonly IDbConnectionFactory _factory;

    public OrderReadRepository(IDbConnectionFactory factory) => _factory = factory;

    public async Task<IReadOnlyList<OrderSummaryDto>> GetUserOrdersAsync(
        Guid userId,
        CancellationToken ct)
    {
        const string sql = """
            SELECT o.Id, o.OrderNumber, o.TotalAmount, o.CreatedAt
            FROM dbo.Orders AS o WITH (NOLOCK)
            WHERE o.UserId = @UserId
            ORDER BY o.CreatedAt DESC
            """;

        using var conn = _factory.CreateConnection();
        var rows = await conn.QueryAsync<OrderSummaryDto>(
            new CommandDefinition(sql, new { UserId = userId }, cancellationToken: ct));

        return rows.AsList();
    }
}`,
} as const;
