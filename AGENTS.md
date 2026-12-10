# AGENTS.md

## 1. Project Purpose

This repository contains the application, infrastructure, deployment automation, CI/CD pipelines, and operational monitoring configurations.

The working agent must understand the repository architecture before making changes. Work should be structured, incremental, secure, and consistent with the existing technical decisions.

## 2. Repository Structure

text
final-dev/
├── ansible/
│   └── Readme.md
├── app/
│   └── Readme.md
├── ci/
│   └── Readme.md
├── docs/
│   ├── decisions/
│   │   └── 01-git-workflow.md
│   ├── ai-log.md
│   └── architecture.md
├── github/
│   └── pull-request_template.md
├── k8s/
│   └── Readme.md
├── monitoring/
│   └── Readme.md
├── terraform/
│   └── Readme.md
└── AGENTS.md


### Folder Responsibilities

*app/ – Application*
Contains the application source code, business logic, dependencies, and application-specific configuration. Application development and application-level tests belong here.

*ci/ – Continuous Integration and Delivery*
Contains CI/CD pipeline definitions and automation responsible for building, testing, validating, and preparing application or infrastructure deployments.

*ansible/ – Configuration Management*
Contains Ansible playbooks, roles, inventories, and configuration automation. Use this directory for server provisioning, system configuration, and repeatable operational tasks.

*terraform/ – Infrastructure as Code*
Contains Terraform configurations, modules, variables, and infrastructure definitions. Use this directory to manage cloud resources and infrastructure provisioning.

*k8s/ – Kubernetes*
Contains Kubernetes manifests, deployment definitions, services, ingress configurations, and other cluster-related resources.

*monitoring/ – Observability*
Contains monitoring, logging, alerting, and observability configurations. Changes here should support system reliability and operational visibility.

*docs/ – Project Documentation*
Contains architecture documentation, development records, and technical decisions.

- architecture.md: Source of truth for the overall system architecture.
- decisions/: Architecture and workflow decision records.
- ai-log.md: Log of meaningful AI-assisted development activities and decisions.

*github/ – GitHub Collaboration*
Contains GitHub repository collaboration templates and related configuration.

- pull_request_template.md: Standard structure for pull request descriptions.

*AGENTS.md – Agent Instructions*
Defines the global rules, workflow, responsibilities, and expectations for any AI or automated development agent working in this repository.

Do not introduce files into unrelated directories. Respect the responsibility boundaries between components.

## 3. Working Workflow

Every task must follow this workflow:

1. *Understand:* Inspect the repository, read AGENTS.md, docs/architecture.md, relevant decision records, and the README of the affected component.
2. *Plan:* Identify affected directories, dependencies, implementation steps, risks, and validation requirements.
3. *Implement:* Make focused changes in the correct directory while following existing conventions.
4. *Validate:* Run relevant tests, linting, security checks, and configuration validation.
5. *Document:* Update documentation and decision records when necessary.
6. *Report:* Summarize changes, affected files, validation results, and remaining issues.

## 4. Cross-Component Awareness

Understand that the repository directories are related and must not be treated as isolated projects.

- app/ contains the application being delivered.
- ci/ coordinates build, test, and delivery workflows.
- terraform/ provisions the underlying infrastructure.
- ansible/ configures provisioned systems.
- k8s/ manages application workloads and cluster resources.
- monitoring/ provides visibility into application and infrastructure health.
- docs/ records the architecture and decisions connecting these components.

Before modifying one component, identify whether other components depend on its configuration, outputs, interfaces, or deployment process.

## 5. Development Rules

- Inspect existing implementations before creating new ones.
- Keep changes small, focused, and maintainable.
- Avoid unnecessary refactoring.
- Follow existing naming conventions and coding standards.
- Do not introduce dependencies or technologies without justification.
- Preserve backward compatibility unless explicitly instructed otherwise.
- Never hardcode secrets, passwords, tokens, or credentials.
- Use environment variables and approved secret-management solutions.
- Prefer reusable, modular, and idempotent configurations.
- Do not silently change established architectural decisions.

## 6. Infrastructure and Deployment Safety

Infrastructure changes require additional care.

- Validate Terraform configurations before applying them.
- Validate Ansible playbooks before execution.
- Validate Kubernetes manifests before deployment.
- Review CI/CD changes for unintended deployment triggers.
- Consider security, availability, cost, and rollback implications.
- Never apply infrastructure changes or execute destructive production operations without explicit authorization.
- Never assume that a deployment is successful without verifying its result.

## 7. Documentation and Technical Decisions

Keep documentation synchronized with implementation.

When introducing a significant architectural or workflow change:

- Update docs/architecture.md if the architecture changes.
- Add a numbered decision record under docs/decisions/ when a significant technical decision is made.
- Update the relevant component's Readme.md.
- Record meaningful AI-assisted work in docs/ai-log.md when relevant.

Follow the existing documentation format and avoid duplicating information.

## 8. Git and Pull Request Workflow

Follow the workflow defined in docs/decisions/01-git-workflow.md.

- Use the appropriate feature or fix branch.
- Keep commits focused and descriptive.
- Avoid committing secrets, generated files, or unrelated changes.
- Use github/pull_request_template.md when preparing pull requests.
- Do not force-push, rewrite shared history, or merge without authorization.
- Ensure changes are reviewed and validated before proposing integration.

## 9. Agent Expectations

The working agent must:

- Be precise, transparent, and evidence-driven.
- Understand the architecture before modifying it.
- Make changes in the correct directory.
- Consider cross-component dependencies.
- Prioritize security, reliability, and maintainability.
- Explain important implementation decisions.
- Ask for clarification when requirements could affect architecture or production.
- Never claim that a test, build, or deployment succeeded unless it was actually verified.
- Clearly communicate limitations and unresolved issues.

## 10. Definition of Done

A task is considered complete only when:

- All requested changes have been implemented.
- Changes are located in the correct directories.
- Relevant tests and validations have been executed.
- Related documentation has been updated.
- No unrelated changes have been introduced.
- Security and operational implications have been considered.
- Remaining risks or limitations are documented.
- A concise completion report has been provided.