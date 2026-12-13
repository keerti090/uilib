import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { action } from '@storybook/addon-actions';
import { AgGridTableComponent } from './ag-grid-table.component';
import { ColumnManagerComponent } from '../column-manager/column-manager.component';
import { IconComponent } from '../icon/icon.component';

// Sample data for stories
const sampleRowData = [
  { id: 1, firstName: 'John', lastName: 'Doe', email: 'john.doe@example.com', age: 32, department: 'Engineering', status: 'Active', salary: 95000, hireDate: '2020-03-15' },
  { id: 2, firstName: 'Jane', lastName: 'Smith', email: 'jane.smith@example.com', age: 28, department: 'Marketing', status: 'Active', salary: 78000, hireDate: '2021-07-22' },
  { id: 3, firstName: 'Robert', lastName: 'Johnson', email: 'robert.johnson@example.com', age: 45, department: 'Sales', status: 'Active', salary: 120000, hireDate: '2018-11-05' },
  { id: 4, firstName: 'Emily', lastName: 'Williams', email: 'emily.williams@example.com', age: 35, department: 'Engineering', status: 'On Leave', salary: 105000, hireDate: '2019-09-12' },
  { id: 5, firstName: 'Michael', lastName: 'Brown', email: 'michael.brown@example.com', age: 29, department: 'HR', status: 'Active', salary: 65000, hireDate: '2022-01-30' },
  { id: 6, firstName: 'Sarah', lastName: 'Davis', email: 'sarah.davis@example.com', age: 41, department: 'Finance', status: 'Active', salary: 110000, hireDate: '2017-05-18' },
  { id: 7, firstName: 'David', lastName: 'Miller', email: 'david.miller@example.com', age: 33, department: 'Engineering', status: 'Active', salary: 98000, hireDate: '2020-08-14' },
  { id: 8, firstName: 'Lisa', lastName: 'Wilson', email: 'lisa.wilson@example.com', age: 27, department: 'Marketing', status: 'Inactive', salary: 72000, hireDate: '2022-03-01' },
  { id: 9, firstName: 'James', lastName: 'Moore', email: 'james.moore@example.com', age: 38, department: 'Sales', status: 'Active', salary: 115000, hireDate: '2019-02-28' },
  { id: 10, firstName: 'Jennifer', lastName: 'Taylor', email: 'jennifer.taylor@example.com', age: 31, department: 'Engineering', status: 'Active', salary: 92000, hireDate: '2021-10-10' },
  { id: 11, firstName: 'William', lastName: 'Anderson', email: 'william.anderson@example.com', age: 44, department: 'Finance', status: 'Active', salary: 125000, hireDate: '2016-07-25' },
  { id: 12, firstName: 'Amanda', lastName: 'Thomas', email: 'amanda.thomas@example.com', age: 26, department: 'HR', status: 'Active', salary: 60000, hireDate: '2023-02-15' },
  { id: 13, firstName: 'Christopher', lastName: 'Jackson', email: 'christopher.jackson@example.com', age: 36, department: 'Engineering', status: 'On Leave', salary: 102000, hireDate: '2019-12-03' },
  { id: 14, firstName: 'Michelle', lastName: 'White', email: 'michelle.white@example.com', age: 30, department: 'Marketing', status: 'Active', salary: 80000, hireDate: '2021-05-20' },
  { id: 15, firstName: 'Daniel', lastName: 'Harris', email: 'daniel.harris@example.com', age: 42, department: 'Sales', status: 'Active', salary: 118000, hireDate: '2018-04-12' },
];

const columnDefs = [
  { headerName: 'ID', field: 'id', width: 80, filter: 'agNumberColumnFilter', sortable: true },
  { headerName: 'First Name', field: 'firstName', filter: 'agTextColumnFilter', sortable: true },
  { headerName: 'Last Name', field: 'lastName', filter: 'agTextColumnFilter', sortable: true },
  { headerName: 'Email', field: 'email', filter: 'agTextColumnFilter', sortable: true, flex: 1 },
  { headerName: 'Age', field: 'age', width: 100, filter: 'agNumberColumnFilter', sortable: true },
  { headerName: 'Department', field: 'department', filter: 'agTextColumnFilter', sortable: true },
  { headerName: 'Status', field: 'status', filter: 'agTextColumnFilter', sortable: true, width: 120 },
  { headerName: 'Salary', field: 'salary', width: 130, filter: 'agNumberColumnFilter', sortable: true, valueFormatter: (params: any) => '$' + params.value.toLocaleString() },
  { headerName: 'Hire Date', field: 'hireDate', width: 140, filter: 'agDateColumnFilter', sortable: true },
];

const defaultColDef = {
  resizable: true,
  sortable: true,
  filter: true,
  minWidth: 100,
  flex: 1,
};

const meta: Meta<AgGridTableComponent> = {
  title: 'components/AgGridTable',
  component: AgGridTableComponent,
  tags: ['autodocs'],
  decorators: [
    moduleMetadata({
      imports: [AgGridTableComponent, ColumnManagerComponent, IconComponent],
    }),
  ],
  argTypes: {
    rowData: { control: 'object' },
    columnDefs: { control: 'object' },
    defaultColDef: { control: 'object' },
    pagination: { control: 'boolean' },
    paginationPageSize: { control: 'number' },
    rowSelection: { control: 'select', options: ['single', 'multiple'] },
    compact: { control: 'boolean' },
    bordered: { control: 'boolean' },
    striped: { control: 'boolean' },
    showToolbar: { control: 'boolean' },
    showStatusBar: { control: 'boolean' },
    showPaginationControls: { control: 'boolean' },
    title: { control: 'text' },
    subtitle: { control: 'text' },
    loading: { control: 'boolean' },
    error: { control: 'text' },
    emptyText: { control: 'text' },
    gridReady: { action: 'gridReady' },
    rowClicked: { action: 'rowClicked' },
    rowDoubleClicked: { action: 'rowDoubleClicked' },
    cellClicked: { action: 'cellClicked' },
    selectionChanged: { action: 'selectionChanged' },
    columnResized: { action: 'columnResized' },
    sortChanged: { action: 'sortChanged' },
    filterChanged: { action: 'filterChanged' },
    paginationChanged: { action: 'paginationChanged' },
    refresh: { action: 'refresh' },
    retry: { action: 'retry' },
    exportCsvEvent: { action: 'exportCsvEvent' },
    exportExcelEvent: { action: 'exportExcelEvent' },
    columnManagerChange: { action: 'columnManagerChange' },
  },
  args: {
    rowData: sampleRowData,
    columnDefs: columnDefs,
    defaultColDef: defaultColDef,
    pagination: true,
    paginationPageSize: 10,
    rowSelection: 'single',
    compact: false,
    bordered: true,
    striped: false,
    showToolbar: true,
    showStatusBar: true,
    showPaginationControls: true,
    title: 'Employee Directory',
    subtitle: 'Manage and view all employees',
    loading: false,
    error: '',
    emptyText: 'No employees found',
  },
};

export default meta;
type Story = StoryObj<AgGridTableComponent>;

export const Default: Story = {};

export const Compact: Story = {
  args: {
    compact: true,
    paginationPageSize: 15,
  },
};

export const Striped: Story = {
  args: {
    striped: true,
  },
};

export const NoBorder: Story = {
  args: {
    bordered: false,
  },
};

export const MultipleSelection: Story = {
  args: {
    rowSelection: 'multiple',
    rowMultiSelectWithClick: true,
  },
};

export const WithPagination: Story = {
  args: {
    pagination: true,
    paginationPageSize: 5,
    showPaginationControls: true,
  },
};

export const WithoutPagination: Story = {
  args: {
    pagination: false,
    showPaginationControls: false,
  },
};

export const WithoutToolbar: Story = {
  args: {
    showToolbar: false,
    showStatusBar: false,
  },
};

export const Loading: Story = {
  args: {
    loading: true,
    rowData: [],
  },
};

export const Error: Story = {
  args: {
    error: 'Failed to load data. Please try again.',
    rowData: [],
  },
};

export const Empty: Story = {
  args: {
    rowData: [],
    emptyText: 'No employees found. Click "Add Employee" to get started.',
    emptyAction: {
      label: 'Add Employee',
      handler: action('addEmployee'),
    },
  },
};

export const CustomColumns: Story = {
  args: {
    columnDefs: [
      { headerName: 'Name', field: 'firstName', filter: 'agTextColumnFilter', sortable: true, cellRenderer: (params: any) => `${params.data.firstName} ${params.data.lastName}` },
      { headerName: 'Email', field: 'email', filter: 'agTextColumnFilter', sortable: true, flex: 1 },
      { headerName: 'Department', field: 'department', filter: 'agTextColumnFilter', sortable: true },
      { headerName: 'Status', field: 'status', filter: 'agTextColumnFilter', sortable: true, width: 120, cellRenderer: (params: any) => {
        const statusColors: Record<string, string> = {
          'Active': '#238823',
          'Inactive': '#D2222D',
          'On Leave': '#FB9500',
        };
        return `<span style="color: ${statusColors[params.value] || '#111'}; font-weight: 500;">${params.value}</span>`;
      }},
    ],
    title: 'Custom Columns',
    subtitle: 'Example with custom cell renderers',
  },
};

export const GroupedColumns: Story = {
  args: {
    columnDefs: [
      { headerName: 'Personal', headerGroup: 'Personal', children: [
        { headerName: 'First Name', field: 'firstName', filter: 'agTextColumnFilter', sortable: true },
        { headerName: 'Last Name', field: 'lastName', filter: 'agTextColumnFilter', sortable: true },
        { headerName: 'Email', field: 'email', filter: 'agTextColumnFilter', sortable: true, flex: 1 },
      ]},
      { headerName: 'Employment', headerGroup: 'Employment', children: [
        { headerName: 'Department', field: 'department', filter: 'agTextColumnFilter', sortable: true },
        { headerName: 'Status', field: 'status', filter: 'agTextColumnFilter', sortable: true, width: 120 },
        { headerName: 'Hire Date', field: 'hireDate', width: 140, filter: 'agDateColumnFilter', sortable: true },
      ]},
      { headerName: 'Compensation', headerGroup: 'Compensation', children: [
        { headerName: 'Salary', field: 'salary', width: 130, filter: 'agNumberColumnFilter', sortable: true, valueFormatter: (params: any) => '$' + params.value.toLocaleString() },
        { headerName: 'Age', field: 'age', width: 100, filter: 'agNumberColumnFilter', sortable: true },
      ]},
    ],
    title: 'Grouped Columns',
    subtitle: 'Columns organized in header groups',
  },
};

export const LargeDataset: Story = {
  args: {
    rowData: Array.from({ length: 1000 }, (_, i) => ({
      id: i + 1,
      firstName: `First${i + 1}`,
      lastName: `Last${i + 1}`,
      email: `user${i + 1}@example.com`,
      age: 20 + (i % 50),
      department: ['Engineering', 'Marketing', 'Sales', 'HR', 'Finance'][i % 5],
      status: ['Active', 'Inactive', 'On Leave'][i % 3],
      salary: 50000 + (i % 100) * 1000,
      hireDate: `202${(i % 4)}-${String((i % 12) + 1).padStart(2, '0')}-${String((i % 28) + 1).padStart(2, '0')}`,
    })),
    pagination: true,
    paginationPageSize: 50,
    title: 'Large Dataset (1000 rows)',
    subtitle: 'Virtual scrolling with pagination',
  },
};

export const WithCustomActions: Story = {
  args: {
    customToolbarActions: [
      {
        id: 'add',
        label: 'Add',
        icon: 'add',
        primary: true,
        showLabel: true,
        handler: action('addClicked'),
      },
      {
        id: 'settings',
        label: 'Settings',
        icon: 'settings',
        showLabel: false,
        handler: action('settingsClicked'),
      },
    ],
    title: 'Custom Toolbar Actions',
    subtitle: 'Example with custom action buttons',
  },
};

export const CustomTheme: Story = {
  args: {
    theme: {
      name: 'dark',
      colors: {
        background: '#1E1E1E',
        foreground: '#FFFFFF',
        headerBackground: '#2D2D2D',
        headerForeground: '#FFFFFF',
        rowHoverBackground: '#333333',
        rowSelectedBackground: '#0C558C',
        rowSelectedForeground: '#FFFFFF',
        borderColor: '#444444',
        gridLinesColor: '#333333',
        primaryColor: '#4A9EFF',
        secondaryColor: '#FFB84D',
        successColor: '#4CAF50',
        warningColor: '#FFC107',
        errorColor: '#F44336',
      },
      spacing: {
        cellPadding: '8px 12px',
        headerHeight: '40px',
        rowHeight: '40px',
      },
      typography: {
        fontFamily: '"Inter", sans-serif',
        fontSize: '14px',
        headerFontSize: '14px',
        headerFontWeight: '500',
      },
      borderRadius: '4px',
    },
    title: 'Custom Dark Theme',
    subtitle: 'Example with custom theme configuration',
  },
};