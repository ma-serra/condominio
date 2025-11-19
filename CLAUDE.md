# CLAUDE.md - AI Assistant Guide for Condominio Project

## Project Overview

**Sistema de Gestão para Condomínios** (Condominium Management System) is a comprehensive web application for managing residential condominiums in Brazil. It handles property registration, resident management, accounts receivable, bank accounts, budgeting, and accounting.

- **Language**: Portuguese (Brazilian)
- **Type**: Spring Boot Web Application
- **Packaging**: WAR (for Tomcat deployment)
- **Purpose**: Bachelor's thesis project - Full documentation available at [UFU Repository](https://repositorio.ufu.br/handle/123456789/23437)

## Technology Stack

### Backend
- **Java**: 1.8
- **Spring Boot**: 2.0.2.RELEASE
- **Spring Data JPA**: Database persistence
- **Spring Security**: Authentication and authorization
- **Hibernate**: ORM with MySQL dialect
- **Maven**: Build and dependency management

### Frontend
- **Thymeleaf**: Server-side template engine
- **Bootstrap**: CSS framework
- **jQuery**: JavaScript library
- **Chart.js**: Data visualization
- **Font Awesome**: Icon library

### Database
- **MySQL**: Primary database (MySQL 5 InnoDB)
- **Schema**: Located at `src/main/resources/schema.sql`

### Deployment
- **Embedded Tomcat**: Development
- **External Tomcat**: Production (WAR deployment)
- **Heroku**: Cloud deployment support configured

## Project Structure

```
condominio/
├── src/
│   ├── main/
│   │   ├── java/app/condominio/
│   │   │   ├── controller/          # MVC Controllers
│   │   │   ├── dao/                 # Data Access Objects (Spring Data Repositories)
│   │   │   ├── domain/              # JPA Entity Models
│   │   │   │   ├── enums/           # Enumeration types
│   │   │   │   └── validators/      # Custom validators
│   │   │   ├── service/             # Business logic layer
│   │   │   ├── AsyncConfig.java     # Async configuration
│   │   │   ├── CondominioApplication.java  # Main Spring Boot application
│   │   │   ├── ControllersConfig.java      # Controllers configuration
│   │   │   └── WebSecurityConfig.java      # Security configuration
│   │   └── resources/
│   │       ├── static/              # Static assets (CSS, JS, fonts)
│   │       │   ├── css/
│   │       │   ├── js/
│   │       │   ├── misc/
│   │       │   └── webfonts/
│   │       ├── templates/           # Thymeleaf templates
│   │       │   ├── fragmentos/      # Reusable template fragments
│   │       │   ├── sindico/         # Admin/manager views
│   │       │   └── site/            # Public views
│   │       ├── application.properties  # Application configuration
│   │       ├── messages.properties     # i18n messages
│   │       ├── banner.txt             # Spring Boot banner
│   │       ├── schema.sql             # Database schema
│   │       └── data.sql               # Initial data (empty)
│   └── test/java/app/condominio/    # Test files
├── demo/                            # Screenshots
├── pom.xml                          # Maven configuration
├── README.md                        # User documentation
├── LICENSE.md                       # GNU AGPL v3.0 license
└── .gitignore                       # Git ignore rules
```

## Architecture Patterns

### Layer Architecture
The application follows a standard **MVC + Service + DAO** layered architecture:

1. **Controller Layer** (`controller/`)
   - Handle HTTP requests/responses
   - Request mapping and routing
   - Form validation
   - Return Thymeleaf view names

2. **Service Layer** (`service/`)
   - Business logic implementation
   - Transaction management
   - Interface + Implementation pattern (e.g., `CobrancaService` + `CobrancaServiceImpl`)
   - `CrudService<T>`: Base interface for CRUD operations

3. **DAO Layer** (`dao/`)
   - Spring Data JPA repositories
   - Extend `PagingAndSortingRepository<Entity, Long>`
   - Custom query methods following Spring Data naming conventions
   - Example: `Boolean existsByCnpjAndIdCondominioNot(String cnpj, Long id)`

4. **Domain Layer** (`domain/`)
   - JPA entities with `@Entity` annotation
   - Table mappings with `@Table`
   - Relationships: `@OneToMany`, `@OneToOne`, `@ManyToOne`, `@ManyToMany`
   - Lazy loading strategy with `FetchType.LAZY`
   - Cascade operations and orphan removal
   - Bean validation annotations (`@NotBlank`, `@Email`, `@Size`, etc.)
   - Custom validators (e.g., `@CNPJ`)

### Key Domain Entities

- **Condominio**: Main entity representing a condominium complex
- **Usuario**: User accounts with authentication
- **Bloco**: Building/block within a condominium
- **Moradia**: Individual property/unit
- **Pessoa**: Person (resident or owner)
- **Conta**: Financial account
- **Cobranca**: Charge/billing
- **Movimento**: Financial transaction/movement
- **Categoria**: Category for accounting
- **Periodo**: Accounting period
- **Orcamento**: Budget

### Security Model

Located in `WebSecurityConfig.java`:

- **Authentication**: JDBC-based using database tables
- **Authorization**: Role-based access control with three roles:
  - `ADMIN`: Administrative access (`/admin/**`)
  - `SINDICO`: Manager/administrator of condominium (`/sindico/**`)
  - `CONDOMINO`: Resident access (`/condomino/**`)
- **Password Encoding**: Delegating password encoder
- **Remember Me**: Persistent token-based
- **CSRF Protection**: Enabled
- **Login**: Custom login page at `/entrar`
- **Logout**: `/sair` endpoint

### Validation
- Bean Validation (JSR-303/JSR-380) annotations
- Custom validators in `domain/validators/` (e.g., CNPJ validator)
- Client-side validation with JavaScript/jQuery
- Server-side validation in controllers

## Configuration

### Environment Variables

The application uses environment variables for configuration (with defaults):

**Database:**
- `SPRING_DATASOURCE_URL`: Database connection string (default: `jdbc:mysql://localhost:3306/condominio?createDatabaseIfNotExist=true&useSSL=false`)
- `SPRING_DATASOURCE_USERNAME`: Database username (default: `root`)
- `SPRING_DATASOURCE_PASSWORD`: Database password (default: `root`)
- `SPRING_DATASOURCE_MAX_ACTIVE`: Connection pool size (default: `10`)

**Email (SMTP):**
- `MAIL_HOST`: SMTP server (default: `smtp.gmail.com`)
- `MAIL_USERNAME`: Email username
- `MAIL_PASSWORD`: Email password
- `MAIL_PORT`: SMTP port (default: `587`)
- `MAIL_TLS`: Enable TLS (default: `true`)
- `MAIL_AUTH`: Enable authentication (default: `true`)

**Server:**
- `PORT`: Application port (default: `8080`)
- `SESSION_COOKIE_SECURE_FLAG`: Secure cookies (default: `false`)

**JPA:**
- `SPRING_JPA_TIMEZONE`: Database timezone (default: `America/Sao_Paulo`)
- `SPRING_JPA_SHOW_SQL`: Show SQL queries (default: `true`)

### Database Setup

1. Create MySQL database (recommended name: `condominio`)
2. Execute `src/main/resources/schema.sql` to create tables
3. Set environment variables or use defaults

### Running the Application

**Development (Eclipse/STS):**
```
Right-click project → Run As → Spring Boot App
```

**Maven:**
```bash
mvn spring-boot:run
```

**Production (WAR):**
```bash
mvn clean package
# Deploy target/Condominio-0.0.1-SNAPSHOT.war to Tomcat
```

Access: `http://localhost:8080`

## Development Workflows

### Adding a New Entity

1. **Create Entity** in `domain/`
   - Add `@Entity` and `@Table` annotations
   - Define fields with validation annotations
   - Add relationships (`@OneToMany`, etc.)
   - Generate getters/setters
   - Override `hashCode()`, `equals()`, and optionally `compareTo()`

2. **Create DAO** in `dao/`
   - Extend `PagingAndSortingRepository<Entity, Long>`
   - Add custom query methods if needed

3. **Create Service Interface and Implementation** in `service/`
   - Interface extends `CrudService<Entity>` if applicable
   - Implementation with `@Service` annotation
   - Inject DAO with `@Autowired`
   - Add business logic methods

4. **Create Controller** in `controller/`
   - Add `@Controller` annotation
   - Inject service layer
   - Map URLs with `@GetMapping` / `@PostMapping`
   - Handle form submission and validation
   - Return appropriate view names

5. **Create Thymeleaf Templates** in `templates/sindico/` or `templates/site/`
   - Use fragments from `templates/fragmentos/` for consistency
   - Form binding with `th:object` and `th:field`
   - Display validation errors

6. **Update Navigation** in `templates/fragmentos/lateral.html` or other fragments

### Modifying Security Rules

Edit `WebSecurityConfig.java`:
- Add new URL patterns in `configure(HttpSecurity http)` method
- Specify required authorities
- Update authorization queries if needed

### Adding New Database Fields

1. Modify entity class
2. Generate database migration script (manual)
3. Update Thymeleaf templates
4. Update service layer if business logic changes

### Frontend Modifications

**CSS/JavaScript:**
- Static files in `src/main/resources/static/`
- Reference in templates: `th:href="@{/css/...}"` or `th:src="@{/js/...}"`

**Templates:**
- Use Thymeleaf syntax
- Fragment inclusion: `th:replace="fragmentos/layoutSindico :: layout"`
- Conditional rendering: `th:if`, `th:unless`
- Iteration: `th:each`
- Security integration: `sec:authorize="hasAuthority('SINDICO')"`

## Code Conventions

### Naming Conventions

**Java Classes:**
- Entities: Singular nouns (e.g., `Condominio`, `Pessoa`)
- Controllers: `<Entity>Controller` (e.g., `CondominioController`)
- Services: `<Entity>Service` (interface) + `<Entity>ServiceImpl` (implementation)
- DAOs: `<Entity>Dao`
- Enums: Descriptive names (e.g., `TipoConta`, `SituacaoCobranca`)

**Database:**
- Tables: Plural, lowercase (e.g., `condominios`, `pessoas`)
- Columns: Lowercase, compound words concatenated (e.g., `razaosocial`, `numeroend`)
- Primary keys: `id<entity>` (e.g., `idcondominio`)
- Foreign keys: `id_<entity>` (e.g., `id_usuario`)

**Variables:**
- camelCase for Java variables
- Portuguese names matching domain language

**Methods:**
- Standard CRUD: `salvar`, `deletar`, `buscar`, `listar`
- Query methods: Follow Spring Data naming (e.g., `findByNome`, `existsByCnpj`)

### Package Organization

- Keep related functionality together
- Use sub-packages for organization (`domain/enums`, `domain/validators`)
- Follow standard Java package naming

### Error Handling

- Use Spring's exception handling mechanisms
- Validation errors displayed in templates with `th:errors`
- Custom error page: `templates/error.html`

### Transaction Management

- Service layer methods annotated with `@Transactional` where needed
- Spring manages transactions automatically for repository methods

## Testing

- Test directory: `src/test/java/app/condominio/`
- JUnit tests with Spring Boot Test support
- Dependencies: `spring-boot-starter-test`, `spring-security-test`

## Important Notes for AI Assistants

### Language Considerations

1. **Code and database are in Portuguese** - maintain consistency
2. **Domain terminology** is specific to Brazilian real estate (e.g., "síndico" = building manager)
3. **Comments in code** are minimal; rely on context and documentation

### Business Domain

- **Condomínio**: Can have multiple buildings (blocos)
- **Moradia**: Individual units within buildings
- **Condômino**: Resident/owner of a unit
- **Síndico**: Manager/administrator of the condominium
- **Cobrança**: Monthly fees or special charges
- **Movimento**: Financial transactions (income/expenses)

### Common Pitfalls

1. **Lazy Loading**: Be aware of LazyInitializationException
   - Use `@Transactional` or fetch joins when needed
   - Most relationships use `FetchType.LAZY`

2. **Cascade Operations**: Defined at entity level
   - `CascadeType.REMOVE` with `orphanRemoval=true` for dependent entities

3. **Validation**: Both client and server-side
   - Don't rely solely on client-side validation
   - Custom validators for Brazilian-specific formats (CPF, CNPJ)

4. **Security**: URLs must be properly secured
   - Check `WebSecurityConfig.java` before adding new endpoints
   - Use `@PreAuthorize` or configure in security config

5. **Character Encoding**: UTF-8 throughout
   - Some files show encoding issues in comments (�)
   - Ensure UTF-8 when creating new files

### Making Changes

**When adding features:**
1. Check existing patterns in similar controllers/services
2. Follow the established layered architecture
3. Maintain Portuguese naming for domain concepts
4. Add validation at both entity and form levels
5. Update relevant templates
6. Consider security implications

**When fixing bugs:**
1. Check for lazy loading issues
2. Verify transaction boundaries
3. Review validation logic
4. Test with actual data scenarios

**When refactoring:**
1. Preserve existing API contracts
2. Update all layers consistently
3. Run tests to verify functionality
4. Consider database migration needs

### Integration Points

- **Email Service**: `EmailServiceImpl` for sending notifications
- **Reports**: `RelatorioService` for generating financial reports
- **Charts**: Chart.js integration for dashboard visualizations

### Dependencies Management

- Maven manages all dependencies
- Spring Boot auto-configuration handles most setup
- Check `pom.xml` before adding new dependencies
- Avoid version conflicts with Spring Boot parent

## Useful Commands

```bash
# Build the project
mvn clean install

# Run tests
mvn test

# Package as WAR
mvn clean package

# Run Spring Boot application
mvn spring-boot:run

# Skip tests during build
mvn clean install -DskipTests
```

## Resources

- **README.md**: User-facing installation and usage guide
- **schema.sql**: Complete database schema definition
- **application.properties**: Default configuration values
- **pom.xml**: Project dependencies and build configuration

## Git Workflow

- **Main branch**: Production-ready code
- **Feature branches**: Use descriptive names
- **Commits**: Clear, descriptive messages in Portuguese or English
- **Current branch**: `claude/claude-md-mi6d12m4q8k090vq-01QWnV71LXT2VeiyiyA1ZPd1`

## License

GNU Affero General Public License v3.0 - See LICENSE.md

## Author

Steffan Martins Alves - [LinkedIn](https://www.linkedin.com/in/steffanmartins/)

---

**Last Updated**: 2025-11-19
**Version**: Based on Spring Boot 2.0.2 release
