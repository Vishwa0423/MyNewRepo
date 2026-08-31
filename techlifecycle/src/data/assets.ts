import type { Asset, ComplianceStatus } from '@/types';
import { calcRisk, calcConfidence, daysFrom } from '@/utils/lifecycle';

interface RawAsset {
  id: string;
  ciName: string;
  product: string;
  version: string;
  type: string;
  eosDate: string;
  eolDate: string | null;
  service: string;
  ownerGroup: string;
  criticality: string;
  inUse: boolean;
  deps: string[];
  compliance: ComplianceStatus;
  app: string;
}

const RAW_ASSETS: RawAsset[] = [
  { id: 'CI-001', ciName: 'WIN-PROD-01', product: 'Windows Server 2012 R2', version: '2012 R2', type: 'OS', eosDate: '2023-10-10', eolDate: '2023-10-10', service: 'Finance Portal', ownerGroup: 'Infrastructure Ops', criticality: 'Business Critical', inUse: true, deps: ['SQL Server 2014', 'IIS 8.5', 'Active Directory'], compliance: 'Non-Compliant', app: 'FinanceCore' },
  { id: 'CI-002', ciName: 'PSQL-DB-01', product: 'PostgreSQL', version: '11', type: 'Database', eosDate: '2023-11-09', eolDate: '2023-11-09', service: 'Customer Data Hub', ownerGroup: 'Data Platforms', criticality: 'Business Critical', inUse: true, deps: ['pgBouncer 1.16', 'PostGIS 3.1'], compliance: 'Non-Compliant', app: 'CustomerHub' },
  { id: 'CI-003', ciName: 'K8S-CLUSTER-02', product: 'Kubernetes', version: '1.24', type: 'Container', eosDate: '2024-07-28', eolDate: '2024-07-28', service: 'Microservices Platform', ownerGroup: 'Cloud Engineering', criticality: 'Business Critical', inUse: true, deps: ['Docker 20.10', 'Helm 3.12', 'Calico 3.25', 'Nginx Ingress'], compliance: 'Non-Compliant', app: 'MicroPlatform' },
  { id: 'CI-004', ciName: 'ORA-DB-01', product: 'Oracle Database', version: '12c R2', type: 'Database', eosDate: '2022-03-31', eolDate: '2022-03-31', service: 'ERP Data Layer', ownerGroup: 'Enterprise Apps', criticality: 'Business Critical', inUse: true, deps: ['Oracle RAC', 'Oracle GoldenGate'], compliance: 'Non-Compliant', app: 'ERPCore' },
  { id: 'CI-005', ciName: 'RHEL-APP-03', product: 'Red Hat Enterprise Linux', version: '7', type: 'OS', eosDate: '2024-06-30', eolDate: '2024-06-30', service: 'Application Hosting', ownerGroup: 'Infrastructure Ops', criticality: 'High', inUse: true, deps: ['Apache Tomcat 8.5', 'OpenJDK 11'], compliance: 'Non-Compliant', app: 'AppHosting' },
  { id: 'CI-006', ciName: 'TOMCAT-01', product: 'Apache Tomcat', version: '8.5', type: 'Middleware', eosDate: '2024-03-31', eolDate: '2024-03-31', service: 'Order Management', ownerGroup: 'Integration Services', criticality: 'High', inUse: true, deps: ['OpenJDK 8', 'Spring 5.2'], compliance: 'Non-Compliant', app: 'OrderMgmt' },
  { id: 'CI-007', ciName: 'JENKINS-01', product: 'Jenkins', version: '2.375', type: 'CI/CD', eosDate: '2025-03-01', eolDate: null, service: 'Build Pipeline', ownerGroup: 'DevOps', criticality: 'Medium', inUse: true, deps: ['Docker 20.10'], compliance: 'At Risk', app: 'DevOpsPipeline' },
  { id: 'CI-008', ciName: 'ELASTIC-01', product: 'Elasticsearch', version: '7.17', type: 'Monitoring', eosDate: '2025-08-31', eolDate: null, service: 'Log Analytics', ownerGroup: 'Observability Team', criticality: 'Medium', inUse: true, deps: ['Kibana 7.17', 'Logstash 7.17'], compliance: 'At Risk', app: 'LogAnalytics' },
  { id: 'CI-009', ciName: 'REDIS-CACHE-01', product: 'Redis', version: '6.2', type: 'Cache', eosDate: '2025-07-31', eolDate: null, service: 'Session Store', ownerGroup: 'Platform Engineering', criticality: 'High', inUse: true, deps: ['Sentinel 6.2'], compliance: 'Compliant', app: 'SessionMgmt' },
  { id: 'CI-010', ciName: 'KAFKA-01', product: 'Apache Kafka', version: '2.8', type: 'Messaging', eosDate: '2025-09-12', eolDate: null, service: 'Event Streaming', ownerGroup: 'Integration Services', criticality: 'Business Critical', inUse: true, deps: ['ZooKeeper 3.6', 'Schema Registry'], compliance: 'At Risk', app: 'EventBus' },
  { id: 'CI-011', ciName: 'UBUNTU-SRV-01', product: 'Ubuntu', version: '18.04 LTS', type: 'OS', eosDate: '2023-04-30', eolDate: '2023-04-30', service: 'Dev Workloads', ownerGroup: 'Developer Platform', criticality: 'Medium', inUse: false, deps: [], compliance: 'Non-Compliant', app: 'DevEnv' },
  { id: 'CI-012', ciName: 'NGINX-LB-01', product: 'NGINX', version: '1.18', type: 'Middleware', eosDate: '2025-12-31', eolDate: null, service: 'Load Balancing', ownerGroup: 'Network Ops', criticality: 'High', inUse: true, deps: ['OpenSSL 1.1.1'], compliance: 'Compliant', app: 'TrafficMgmt' },
  { id: 'CI-013', ciName: 'SQL-PROD-01', product: 'SQL Server', version: '2014 SP3', type: 'Database', eosDate: '2024-07-09', eolDate: '2024-07-09', service: 'Reporting Platform', ownerGroup: 'Data Platforms', criticality: 'Business Critical', inUse: true, deps: ['SSRS 2014', 'SSIS 2014'], compliance: 'Non-Compliant', app: 'ReportingHub' },
  { id: 'CI-014', ciName: 'OPENJDK-01', product: 'OpenJDK', version: '8u362', type: 'Runtime', eosDate: '2025-05-31', eolDate: null, service: 'Java Services', ownerGroup: 'Application Engineering', criticality: 'High', inUse: true, deps: ['Spring Boot 2.7', 'Maven 3.8'], compliance: 'At Risk', app: 'JavaPlatform' },
  { id: 'CI-015', ciName: 'VMWARE-ESX-01', product: 'VMware ESXi', version: '6.7', type: 'Virtualization', eosDate: '2023-10-15', eolDate: '2023-10-15', service: 'VM Infrastructure', ownerGroup: 'Infrastructure Ops', criticality: 'Business Critical', inUse: true, deps: ['vCenter 6.7', 'vSAN 6.7'], compliance: 'Non-Compliant', app: 'VMInfra' },
  { id: 'CI-016', ciName: 'DOCKER-HOST-01', product: 'Docker', version: '20.10', type: 'Container', eosDate: '2025-12-10', eolDate: null, service: 'Container Runtime', ownerGroup: 'Cloud Engineering', criticality: 'High', inUse: true, deps: ['containerd 1.6'], compliance: 'Compliant', app: 'ContainerPlatform' },
  { id: 'CI-017', ciName: 'WEBLOGIC-01', product: 'WebLogic', version: '12.2.1.4', type: 'Middleware', eosDate: '2026-12-31', eolDate: null, service: 'Legacy SOA', ownerGroup: 'Enterprise Apps', criticality: 'Medium', inUse: true, deps: ['Oracle JDK 8'], compliance: 'Compliant', app: 'SOAPlatform' },
  { id: 'CI-018', ciName: 'PSQL-DB-02', product: 'PostgreSQL', version: '13', type: 'Database', eosDate: '2025-11-13', eolDate: null, service: 'Analytics Warehouse', ownerGroup: 'Data Platforms', criticality: 'High', inUse: true, deps: ['TimescaleDB 2.9'], compliance: 'Compliant', app: 'DataWarehouse' },
  { id: 'CI-019', ciName: 'K8S-CLUSTER-01', product: 'Kubernetes', version: '1.27', type: 'Container', eosDate: '2024-06-28', eolDate: null, service: 'Dev Cluster', ownerGroup: 'Cloud Engineering', criticality: 'Medium', inUse: true, deps: ['Helm 3.12'], compliance: 'At Risk', app: 'DevCluster' },
  { id: 'CI-020', ciName: 'RHEL-DB-01', product: 'Red Hat Enterprise Linux', version: '8', type: 'OS', eosDate: '2029-05-31', eolDate: null, service: 'Database Hosting', ownerGroup: 'Infrastructure Ops', criticality: 'Business Critical', inUse: true, deps: ['PostgreSQL 15', 'Redis 7'], compliance: 'Compliant', app: 'DBHosting' },
  { id: 'CI-021', ciName: 'UBUNTU-SRV-02', product: 'Ubuntu', version: '20.04 LTS', type: 'OS', eosDate: '2025-04-02', eolDate: null, service: 'API Gateway Host', ownerGroup: 'Network Ops', criticality: 'High', inUse: true, deps: ['NGINX 1.24'], compliance: 'At Risk', app: 'APIGateway' },
  { id: 'CI-022', ciName: 'TOMCAT-02', product: 'Apache Tomcat', version: '9.0', type: 'Middleware', eosDate: '2026-12-31', eolDate: null, service: 'HR Portal', ownerGroup: 'Enterprise Apps', criticality: 'Medium', inUse: true, deps: ['OpenJDK 11'], compliance: 'Compliant', app: 'HRPortal' },
  { id: 'CI-023', ciName: 'ELASTIC-02', product: 'Elasticsearch', version: '8.6', type: 'Monitoring', eosDate: '2026-06-30', eolDate: null, service: 'Security Analytics', ownerGroup: 'Observability Team', criticality: 'High', inUse: true, deps: ['Kibana 8.6'], compliance: 'Compliant', app: 'SecAnalytics' },
  { id: 'CI-024', ciName: 'REDIS-CACHE-02', product: 'Redis', version: '7.0', type: 'Cache', eosDate: '2027-06-01', eolDate: null, service: 'Product Catalog Cache', ownerGroup: 'Platform Engineering', criticality: 'Medium', inUse: true, deps: [], compliance: 'Compliant', app: 'ProductCatalog' },
  { id: 'CI-025', ciName: 'WIN-SRV-2019', product: 'Windows Server 2019', version: '2019', type: 'OS', eosDate: '2029-01-09', eolDate: null, service: 'File Services', ownerGroup: 'Infrastructure Ops', criticality: 'Low', inUse: true, deps: ['DFS', 'WSUS'], compliance: 'Compliant', app: 'FileServices' },
];

export const ASSETS: Asset[] = RAW_ASSETS.map((raw) => {
  const days = daysFrom(raw.eosDate);
  return {
    ...raw,
    _days: days,
    _risk: calcRisk(days, raw.criticality, raw.deps.length, raw.compliance === 'Compliant'),
    _confidence: calcConfidence({ deps: raw.deps, eolDate: raw.eolDate, inUse: raw.inUse }),
    _actions: { change: false, task: false, notify: false, compliance: false },
  };
});

export const ASSET_TYPES = [...new Set(RAW_ASSETS.map((a) => a.type))].sort();
