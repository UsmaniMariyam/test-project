# Contributing to MediGuide

First off, thank you for considering contributing to MediGuide! It's people like you that make MediGuide such a great tool for healthcare accessibility.

## Code of Conduct

This project and everyone participating in it is governed by our Code of Conduct. By participating, you are expected to uphold this code.

## How Can I Contribute?

### Reporting Bugs

Before creating bug reports, please check the existing issues as you might find out that you don't need to create one. When you are creating a bug report, please include as many details as possible:

* **Use a clear and descriptive title**
* **Describe the exact steps to reproduce the problem**
* **Provide specific examples**
* **Describe the behavior you observed and what you expected**
* **Include screenshots if possible**
* **Include your environment details** (OS, browser, Node version)

### Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion, please include:

* **Use a clear and descriptive title**
* **Provide a detailed description of the suggested enhancement**
* **Provide specific examples to demonstrate the steps**
* **Describe the current behavior and expected behavior**
* **Explain why this enhancement would be useful**

### Pull Requests

* Fill in the required template
* Follow the TypeScript/React style guide
* Include appropriate test cases
* Update documentation as needed
* End all files with a newline

## Development Process

### Setup Development Environment

1. Fork the repo
2. Clone your fork
3. Install dependencies: `npm install`
4. Create a branch: `git checkout -b feature/my-feature`
5. Make your changes
6. Run tests: `npm test`
7. Run linter: `npm run lint`
8. Commit your changes: `git commit -m 'Add some feature'`
9. Push to your fork: `git push origin feature/my-feature`
10. Submit a pull request

### Coding Standards

#### TypeScript

* Use TypeScript for all new code
* Define proper types and interfaces
* Avoid `any` type when possible
* Use meaningful variable names

#### React

* Use functional components with hooks
* Follow React best practices
* Keep components small and focused
* Use proper prop types

#### CSS

* Use CSS variables for theming
* Follow BEM naming convention
* Keep styles modular
* Ensure responsive design

#### Testing

* Write unit tests for new features
* Maintain test coverage above 80%
* Test edge cases
* Use meaningful test descriptions

### Commit Messages

* Use present tense ("Add feature" not "Added feature")
* Use imperative mood ("Move cursor to..." not "Moves cursor to...")
* Limit first line to 72 characters
* Reference issues and pull requests

Examples:
```
feat: Add voice input support for Hindi
fix: Resolve language switching bug
docs: Update README with new features
style: Format code according to style guide
test: Add tests for authentication flow
```

### Branch Naming

* `feature/` - New features
* `fix/` - Bug fixes
* `docs/` - Documentation changes
* `refactor/` - Code refactoring
* `test/` - Test additions or changes

Examples:
```
feature/voice-input
fix/language-persistence
docs/update-readme
refactor/auth-context
test/chatbot-component
```

## Project Structure

```
mediguide-app/
├── src/
│   ├── components/     # Reusable components
│   ├── contexts/       # React contexts
│   ├── pages/          # Page components
│   ├── translations/   # i18n files
│   └── types/          # TypeScript types
├── docs/               # Documentation
└── public/             # Static assets
```

## Adding New Languages

To add support for a new language:

1. Add language to `src/contexts/LanguageContext.tsx`
2. Create translation file in `src/translations/`
3. Add language to README.md
4. Test all UI components with new language
5. Update documentation

## Testing Guidelines

### Unit Tests

* Test individual functions and components
* Mock external dependencies
* Use React Testing Library for components
* Aim for high coverage

### Integration Tests

* Test user workflows
* Test component interactions
* Test API integrations
* Test authentication flows

### Property-Based Tests

* Use fast-check for property testing
* Test edge cases automatically
* Validate invariants
* Test with random inputs

## Documentation

* Update README.md for user-facing changes
* Update docs/ for technical changes
* Add JSDoc comments for functions
* Include code examples
* Keep documentation up-to-date

## Accessibility

* Follow WCAG 2.1 Level AA guidelines
* Test with screen readers
* Ensure keyboard navigation
* Maintain proper contrast ratios
* Add ARIA labels where needed

## Performance

* Optimize bundle size
* Lazy load components when possible
* Minimize re-renders
* Use proper React hooks
* Profile performance regularly

## Security

* Never commit sensitive data
* Validate all user inputs
* Sanitize data before display
* Follow security best practices
* Report security issues privately

## Questions?

Feel free to open an issue with your question or reach out to the maintainers.

## Recognition

Contributors will be recognized in:
* README.md contributors section
* Release notes
* Project documentation

Thank you for contributing to MediGuide! 🎉
