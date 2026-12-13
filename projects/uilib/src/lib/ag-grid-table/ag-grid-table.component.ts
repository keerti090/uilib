import {
  Component,
  ElementRef,
  EventEmitter,
  HostListener,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
  ViewChild,
  ViewEncapsulation,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AgGridAngular } from 'ag-grid-angular';
import type {
  BodyScrollEvent,
  CellClickedEvent,
  CellContextMenuEvent,
  CellDoubleClickedEvent,
  CellEditingStartedEvent,
  CellEditingStoppedEvent,
  CellFocusedEvent,
  CellKeyDownEvent,
  FullWidthCellKeyDownEvent,
  CellMouseDownEvent,
  CellMouseOutEvent,
  CellMouseOverEvent,
  CellValueChangedEvent,
  ColDef,
  ColGroupDef,
  ColumnEverythingChangedEvent,
  ColumnGroupOpenedEvent,
  ColumnMovedEvent,
  ColumnPinnedEvent,
  ColumnPivotChangedEvent,
  ColumnResizedEvent,
  ColumnRowGroupChangedEvent,
  ColumnValueChangedEvent,
  ColumnVisibleEvent,
  ComponentStateChangedEvent,
  DisplayedColumnsChangedEvent,
  DragStartedEvent,
  DragStoppedEvent,
  FilterChangedEvent,
  FilterModifiedEvent,
  FirstDataRenderedEvent,
  GetDataPath,
  GetRowIdFunc,
  GridApi,
  GridOptions,
  GridReadyEvent,
  GridSizeChangedEvent,
  IsRowMaster,
  IsRowSelectable,
  ModelUpdatedEvent,
  NewColumnsLoadedEvent,
  PaginationChangedEvent,
  RowClassParams,
  RowClassRules,
  RowClickedEvent,
  RowDoubleClickedEvent,
  RowDragEndEvent,
  RowDragEnterEvent,
  RowDragEvent,
  RowDragLeaveEvent,
  RowGroupOpenedEvent,
  RowHeightParams,
  RowSelectedEvent,
  RowSelectionOptions,
  RowStyle,
  SelectionChangedEvent,
  SortChangedEvent,
  TooltipHideEvent,
  TooltipShowEvent,
  ViewportChangedEvent,
  VirtualRowRemovedEvent,
} from 'ag-grid-community';
import { IconComponent } from '../icon/icon.component';
import { ColumnManagerComponent, ColumnManagerGroup } from '../column-manager/column-manager.component';

/** Inputs forwarded to AG Grid under the same name, and only when set. */
const PASSTHROUGH = [
  'defaultColDef', 'suppressCellFocus', 'animateRows', 'enableCellTextSelection', 'ensureDomOrder',
  'suppressColumnVirtualisation', 'suppressRowVirtualisation', 'rowBuffer', 'maxBlocksInCache',
  'cacheBlockSize', 'infiniteInitialRowCount', 'maxConcurrentDatasourceRequests', 'cacheOverflowSize',
  'rowModelType', 'datasource', 'getRowId', 'getRowHeight', 'isRowMaster', 'masterDetail',
  'detailCellRenderer', 'detailRowHeight', 'detailRowAutoHeight', 'keepDetailRows', 'keepDetailRowsCount',
  'treeData', 'getDataPath', 'groupDefaultExpanded', 'groupDisplayType', 'groupIncludeFooter',
  'groupIncludeTotalFooter', 'groupSelectsFiltered', 'showOpenedGroup', 'groupRemoveSingleChildren',
  'groupRemoveLowestSingleChildren', 'groupHideOpenParents', 'autoGroupColumnDef', 'rowGroupPanelShow',
  'pivotPanelShow', 'pivotMode', 'pivotColumnGroupTotals', 'pivotRowTotals', 'suppressAggFuncInHeader',
  'aggFuncs', 'functionsReadOnly', 'enableRangeSelection', 'enableRangeHandle', 'enableFillHandle',
  'suppressClearOnFillReduction', 'suppressCopyRowsToClipboard', 'suppressLastEmptyLineOnPaste',
  'clipboardDelimiter', 'suppressClipboardApi', 'suppressFocusAfterRefresh', 'suppressScrollOnNewData',
  'suppressPropertyNamesCheck', 'suppressTouch', 'suppressAsyncEvents', 'suppressBrowserResizeObserver',
  'suppressMiddleClickScrolls', 'suppressPreventDefaultOnMouseWheel', 'suppressMenuHide',
  'suppressColumnMoveAnimation', 'suppressRowHoverHighlight', 'suppressRowTransform',
  'suppressDragLeaveHidesColumns', 'suppressFieldDotNotation', 'suppressChangeDetection',
  'suppressCsvExport', 'suppressExcelExport', 'excelStyles', 'defaultCsvExportParams',
  'defaultExcelExportParams', 'localeText', 'rowClass', 'rowClassRules', 'rowStyle', 'getRowStyle',
  'getRowClass',
] as const satisfies ReadonlyArray<keyof GridOptions>;

/** Inputs that together make up AG Grid's `rowSelection` object. */
const SELECTION_INPUTS = [
  'rowSelection', 'rowMultiSelectWithClick', 'suppressRowClickSelection', 'isRowSelectable', 'groupSelectsChildren',
];

export interface AgGridTableColumn<T = any> extends ColDef<T> {
  /** Custom header component */
  headerComponent?: any;
  /** Custom cell renderer component */
  cellRenderer?: any;
  /** Custom cell editor component */
  cellEditor?: any;
  /** Custom filter component */
  filterComponent?: any;
  /** Custom floating filter component */
  floatingFilterComponent?: any;
  /** Custom header group component */
  headerGroupComponent?: any;
  /** Custom cell renderer selector */
  cellRendererSelector?: any;
  /** Custom cell editor selector */
  cellEditorSelector?: any;
  /** Custom filter selector */
  filterSelector?: any;
  /** Custom floating filter selector */
  floatingFilterSelector?: any;
  /** Custom header group selector */
  headerGroupSelector?: any;
  /** Header group name for column grouping */
  headerGroup?: string;
  /** Child columns for header groups */
  children?: AgGridTableColumn<T>[];
}

export interface AgGridTableRowData {
  [key: string]: any;
}

export interface AgGridTableTheme {
  /** Theme name */
  name: string;
  /** Theme colors */
  colors: {
    background: string;
    foreground: string;
    headerBackground: string;
    headerForeground: string;
    rowHoverBackground: string;
    rowSelectedBackground: string;
    rowSelectedForeground: string;
    borderColor: string;
    gridLinesColor: string;
    primaryColor: string;
    secondaryColor: string;
    successColor: string;
    warningColor: string;
    errorColor: string;
  };
  /** Theme spacing */
  spacing: {
    cellPadding: string;
    headerHeight: string;
    rowHeight: string;
  };
  /** Theme typography */
  typography: {
    fontFamily: string;
    fontSize: string;
    headerFontSize: string;
    headerFontWeight: string;
  };
  /** Theme border radius */
  borderRadius: string;
}

export const DEFAULT_THEME: AgGridTableTheme = {
  name: 'default',
  colors: {
    background: '#FFFFFF',
    foreground: '#111111',
    headerBackground: '#F5F5F5',
    headerForeground: '#111111',
    rowHoverBackground: '#F5F5F5',
    rowSelectedBackground: '#E7EEF8',
    rowSelectedForeground: '#111111',
    borderColor: '#CCCCCC',
    gridLinesColor: '#EBEBEB',
    primaryColor: '#0C558C',
    secondaryColor: '#FB9500',
    successColor: '#238823',
    warningColor: '#FFBF00',
    errorColor: '#D2222D',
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
};

@Component({
  selector: 'appcore-ag-grid-table',
  standalone: true,
  imports: [CommonModule, FormsModule, AgGridAngular, IconComponent, ColumnManagerComponent],
  styleUrls: ['./ag-grid-table.scss'],
  // Required so the AG Grid theme and our overrides reach the grid's own DOM.
  encapsulation: ViewEncapsulation.None,
  template: `
    <div class="appcore-ag-grid-table" [class.appcore-ag-grid-table--error]="error" [style.height]="height" [ngStyle]="rootThemeStyles">
      <!-- Toolbar -->
      @if (showToolbar) {
        <div class="appcore-ag-grid-table__toolbar">
          <div class="appcore-ag-grid-table__toolbar-left">
            @if (title) {
              <span class="appcore-ag-grid-table__title">{{ title }}</span>
            }
            @if (subtitle) {
              <span class="appcore-ag-grid-table__subtitle">{{ subtitle }}</span>
            }
          </div>
          <div class="appcore-ag-grid-table__toolbar-right">
            @if (showColumnManager) {
              <button
                type="button"
                class="appcore-ag-grid-table__toolbar-btn"
                (click)="toggleColumnManager()"
                [attr.aria-expanded]="columnManagerOpen"
                aria-label="Manage columns"
              >
                <app-icon icon="view_column" iconSet="material" size="sm"></app-icon>
                <span>Columns</span>
              </button>
            }
            @if (showExport) {
              <div class="appcore-ag-grid-table__export-menu" #exportMenu>
                <button
                  type="button"
                  class="appcore-ag-grid-table__toolbar-btn"
                  (click)="toggleExportMenu()"
                  [attr.aria-expanded]="exportMenuOpen"
                  aria-label="Export options"
                >
                  <app-icon icon="download" iconSet="material" size="sm"></app-icon>
                  <span>Export</span>
                </button>
                @if (exportMenuOpen) {
                  <div class="appcore-ag-grid-table__export-dropdown">
                    <button
                      type="button"
                      class="appcore-ag-grid-table__export-item"
                      (click)="exportCsv()"
                    >
                      <app-icon icon="table_chart" iconSet="material" size="sm"></app-icon>
                      <span>CSV</span>
                    </button>
                    @if (showExcelExport) {
                    <button
                      type="button"
                      class="appcore-ag-grid-table__export-item"
                      (click)="exportExcel()"
                    >
                      <app-icon icon="description" iconSet="material" size="sm"></app-icon>
                      <span>Excel</span>
                    </button>
                    }
                  </div>
                }
              </div>
            }
            @if (showRefresh) {
              <button
                type="button"
                class="appcore-ag-grid-table__toolbar-btn"
                (click)="onRefresh()"
                [disabled]="loading"
                aria-label="Refresh data"
              >
                <app-icon icon="refresh" iconSet="material" size="sm" [class.appcore-ag-grid-table__icon--spinning]="loading"></app-icon>
              </button>
            }
            @if (customToolbarActions.length > 0) {
              <div class="appcore-ag-grid-table__custom-actions">
                @for (action of customToolbarActions; track action.id) {
                  <button
                    type="button"
                    class="appcore-ag-grid-table__toolbar-btn"
                    [class.appcore-ag-grid-table__toolbar-btn--primary]="action.primary"
                    (click)="action.handler($event)"
                    [disabled]="action.disabled"
                    [attr.aria-label]="action.label"
                  >
                    @if (action.icon) {
                      <app-icon [icon]="action.icon" iconSet="material" size="sm"></app-icon>
                    }
                    @if (action.showLabel) {
                      <span>{{ action.label }}</span>
                    }
                  </button>
                }
              </div>
            }
          </div>
        </div>
      }

      <!-- Column Manager Panel -->
      @if (columnManagerOpen) {
        <div class="appcore-ag-grid-table__column-manager-overlay" (click)="onOverlayClick($event)">
          <appcore-column-manager
            [groups]="columnManagerGroups"
            [title]="'Column Visibility'"
            [searchable]="true"
            (apply)="onColumnManagerApply($event)"
            (cancel)="closeColumnManager()"
            class="appcore-ag-grid-table__column-manager-panel"
          ></appcore-column-manager>
        </div>
      }

      <!-- Grid Container -->
      <div class="appcore-ag-grid-table__grid-container">
        <!-- Loading Overlay -->
        @if (loading) {
          <div class="appcore-ag-grid-table__loading-overlay">
            <div class="appcore-ag-grid-table__loading-spinner"></div>
            <span class="appcore-ag-grid-table__loading-text">{{ loadingText || 'Loading...' }}</span>
          </div>
        }

        <!-- Error Overlay -->
        @if (error && !loading) {
          <div class="appcore-ag-grid-table__error-overlay">
            <app-icon icon="error" iconSet="material" size="lg" class="appcore-ag-grid-table__error-icon"></app-icon>
            <span class="appcore-ag-grid-table__error-text">{{ error }}</span>
            @if (showRetry) {
              <button
                type="button"
                class="appcore-ag-grid-table__retry-btn"
                (click)="onRetry()"
              >
                Retry
              </button>
            }
          </div>
        }

        <!-- Empty State -->
        @if (isEmpty) {
          <div class="appcore-ag-grid-table__empty-state">
            <app-icon icon="table_chart" iconSet="material" size="lg" class="appcore-ag-grid-table__empty-icon"></app-icon>
            <span class="appcore-ag-grid-table__empty-text">{{ emptyText || 'No data available' }}</span>
            @if (emptyAction) {
              <button
                type="button"
                class="appcore-ag-grid-table__empty-action"
                (click)="emptyAction.handler($event)"
              >
                {{ emptyAction.label }}
              </button>
            }
          </div>
        }

        <!-- AG Grid -->
        <ag-grid-angular
          class="appcore-ag-grid-table__grid ag-theme-quartz"
          [class.appcore-ag-grid-table__grid--borderless]="!bordered"
          [class.appcore-ag-grid-table__grid--striped]="striped"
          [ngStyle]="gridThemeStyles"
          [gridOptions]="initialOptions"
          [rowData]="rowData"
          [columnDefs]="gridColumnDefs"
          [pagination]="pagination"
          [paginationPageSize]="paginationPageSize"
          (gridReady)="onGridReady($event)"
          (gridPreDestroyed)="onGridPreDestroyed()"
          (modelUpdated)="onModelUpdated($event)"
          (rowSelected)="onRowSelected($event)"
          (selectionChanged)="onSelectionChanged($event)"
          (paginationChanged)="onPaginationChanged($event)"
          (displayedColumnsChanged)="onDisplayedColumnsChanged($event)"
          (cellContextMenu)="onCellContextMenu($event)"
          (columnPivotModeChanged)="pivotModeChanged.emit($event.api.isPivotMode())"
          (gridSizeChanged)="gridSizeChanged.emit($event)"
          (viewportChanged)="viewportChanged.emit($event)"
          (bodyScroll)="bodyScroll.emit($event)"
          (componentStateChanged)="componentStateChanged.emit($event)"
          (firstDataRendered)="firstDataRendered.emit($event)"
          (virtualRowRemoved)="virtualRowRemoved.emit($event)"
          (rowClicked)="rowClicked.emit($event)"
          (rowDoubleClicked)="rowDoubleClicked.emit($event)"
          (cellClicked)="cellClicked.emit($event)"
          (cellDoubleClicked)="cellDoubleClicked.emit($event)"
          (cellMouseDown)="cellMouseDown.emit($event)"
          (cellMouseOver)="cellMouseOver.emit($event)"
          (cellMouseOut)="cellMouseOut.emit($event)"
          (cellKeyDown)="cellKeyDown.emit($event)"
          (cellFocused)="cellFocused.emit($event)"
          (cellEditingStarted)="cellEditingStarted.emit($event)"
          (cellEditingStopped)="cellEditingStopped.emit($event)"
          (cellValueChanged)="cellValueChanged.emit($event)"
          (columnResized)="columnResized.emit($event)"
          (columnMoved)="columnMoved.emit($event)"
          (columnVisible)="columnVisible.emit($event)"
          (columnPinned)="columnPinned.emit($event)"
          (columnGroupOpened)="columnGroupOpened.emit($event)"
          (columnRowGroupChanged)="columnRowGroupChanged.emit($event)"
          (columnPivotChanged)="columnPivotChanged.emit($event)"
          (columnValueChanged)="columnValueChanged.emit($event)"
          (columnEverythingChanged)="columnEverythingChanged.emit($event)"
          (newColumnsLoaded)="newColumnsLoaded.emit($event)"
          (sortChanged)="sortChanged.emit($event)"
          (filterChanged)="filterChanged.emit($event)"
          (filterModified)="filterModified.emit($event)"
          (rowGroupOpened)="rowGroupOpened.emit($event)"
          (dragStarted)="dragStarted.emit($event)"
          (dragStopped)="dragStopped.emit($event)"
          (rowDragEnter)="rowDragEnter.emit($event)"
          (rowDragLeave)="rowDragLeave.emit($event)"
          (rowDragMove)="rowDragMove.emit($event)"
          (rowDragEnd)="rowDragEnd.emit($event)"
          (tooltipShow)="tooltipShow.emit($event)"
          (tooltipHide)="tooltipHide.emit($event)"
        ></ag-grid-angular>
      </div>

      <!-- Status Bar -->
      @if (showStatusBar) {
        <div class="appcore-ag-grid-table__status-bar">
          <div class="appcore-ag-grid-table__status-left">
            <span class="appcore-ag-grid-table__row-count">
              {{ rowCountText }}
            </span>
            @if (selectedCount > 0) {
              <span class="appcore-ag-grid-table__selected-count">
                {{ selectedCount }} selected
              </span>
            }
          </div>
          <div class="appcore-ag-grid-table__status-right">
            @if (pagination && !showPaginationControls) {
              <div class="appcore-ag-grid-table__pagination-info">
                Page {{ currentPage }} of {{ totalPages }}
              </div>
            }
            @if (lastUpdated) {
              <span class="appcore-ag-grid-table__last-updated">
                Updated {{ lastUpdated }}
              </span>
            }
          </div>
        </div>
      }

      <!-- Pagination Controls -->
      @if (pagination && showPaginationControls) {
        <div class="appcore-ag-grid-table__pagination">
          <button
            type="button"
            class="appcore-ag-grid-table__pagination-btn"
            (click)="goToFirstPage()"
            [disabled]="currentPage === 1"
            aria-label="First page"
          >
            <app-icon icon="first_page" iconSet="material" size="sm"></app-icon>
          </button>
          <button
            type="button"
            class="appcore-ag-grid-table__pagination-btn"
            (click)="goToPreviousPage()"
            [disabled]="currentPage === 1"
            aria-label="Previous page"
          >
            <app-icon icon="chevron_left" iconSet="material" size="sm"></app-icon>
          </button>
          <span class="appcore-ag-grid-table__pagination-page">
            Page <input type="number" aria-label="Page number" [value]="currentPage" (change)="goToPage($any($event.target))" min="1" [max]="totalPages" class="appcore-ag-grid-table__pagination-input" /> of {{ totalPages }}
          </span>
          <button
            type="button"
            class="appcore-ag-grid-table__pagination-btn"
            (click)="goToNextPage()"
            [disabled]="currentPage >= totalPages"
            aria-label="Next page"
          >
            <app-icon icon="chevron_right" iconSet="material" size="sm"></app-icon>
          </button>
          <button
            type="button"
            class="appcore-ag-grid-table__pagination-btn"
            (click)="goToLastPage()"
            [disabled]="currentPage >= totalPages"
            aria-label="Last page"
          >
            <app-icon icon="last_page" iconSet="material" size="sm"></app-icon>
          </button>
          <select
            class="appcore-ag-grid-table__pagination-size"
            aria-label="Rows per page"
            [ngModel]="paginationPageSize"
            (ngModelChange)="onPageSizeChange($event)"
          >
            @for (size of pageSizeOptions; track size) {
              <option [ngValue]="size">{{ size }} rows</option>
            }
          </select>
        </div>
      }
    </div>
  `,
})
export class AgGridTableComponent<T = any> implements OnChanges {
  @ViewChild(AgGridAngular) agGrid!: AgGridAngular;
  @ViewChild('exportMenu') exportMenu?: ElementRef<HTMLElement>;

  // Data Inputs
  @Input() rowData: T[] = [];
  @Input() columnDefs: AgGridTableColumn<T>[] = [];
  @Input() defaultColDef?: Partial<ColDef<T>>;

  // Grid Options
  @Input() gridOptions: GridOptions<T> = {};

  // Pagination
  @Input() pagination: boolean = false;
  @Input() paginationPageSize: number = 20;
  @Input() paginationPageSizeSelector: number[] = [10, 20, 50, 100];

  // Selection
  @Input() rowSelection?: 'single' | 'multiple' | RowSelectionOptions<T>;
  @Input() rowMultiSelectWithClick?: boolean;
  @Input() suppressRowClickSelection?: boolean;
  @Input() suppressCellFocus?: boolean;

  // Appearance
  @Input() compact: boolean = false;
  @Input() bordered: boolean = true;
  @Input() striped: boolean = false;
  @Input() animateRows?: boolean;
  @Input() enableCellTextSelection?: boolean;
  @Input() ensureDomOrder?: boolean;

  // Virtualization
  @Input() suppressColumnVirtualisation?: boolean;
  @Input() suppressRowVirtualisation?: boolean;
  @Input() rowHeight?: number;
  @Input() headerHeight?: number;
  @Input() rowBuffer?: number;
  @Input() maxBlocksInCache?: number;
  @Input() cacheBlockSize?: number;
  @Input() infiniteInitialRowCount?: number;
  @Input() maxConcurrentDatasourceRequests?: number;
  @Input() cacheOverflowSize?: number;

  // Row Model
  @Input() rowModelType?: 'clientSide' | 'infinite' | 'viewport' | 'serverSide';
  @Input() datasource?: any;
  @Input() getRowId?: GetRowIdFunc<T>;
  @Input() getRowHeight?: ((params: RowHeightParams<T>) => number | null);
  @Input() isRowSelectable?: IsRowSelectable<T>;
  @Input() isRowMaster?: IsRowMaster<T>;

  // Master Detail
  @Input() masterDetail?: boolean;
  @Input() detailCellRenderer?: any;
  @Input() detailRowHeight?: number;
  @Input() detailRowAutoHeight?: boolean;
  @Input() keepDetailRows?: boolean;
  @Input() keepDetailRowsCount?: number;

  // Tree Data
  @Input() treeData?: boolean;
  @Input() getDataPath?: GetDataPath<T>;
  @Input() groupDefaultExpanded?: number;
  @Input() groupDisplayType?: 'singleColumn' | 'multipleColumns' | 'groupRows' | 'custom';
  @Input() groupIncludeFooter?: boolean;
  @Input() groupIncludeTotalFooter?: boolean;
  @Input() groupSelectsChildren?: boolean;
  @Input() groupSelectsFiltered?: boolean;
  @Input() showOpenedGroup?: boolean;
  @Input() groupRemoveSingleChildren?: boolean;
  @Input() groupRemoveLowestSingleChildren?: boolean;
  @Input() groupHideOpenParents?: boolean;
  @Input() autoGroupColumnDef?: ColDef<T>;

  // Row Grouping
  @Input() rowGroupPanelShow?: 'always' | 'onlyWhenGrouping' | 'never';
  @Input() pivotPanelShow?: 'always' | 'onlyWhenPivoting' | 'never';
  @Input() pivotMode?: boolean;
  @Input() pivotColumnGroupTotals?: 'before' | 'after';
  @Input() pivotRowTotals?: 'before' | 'after';
  @Input() pivotSuppressAutoColumn: boolean = false;
  @Input() suppressAggFuncInHeader?: boolean;
  @Input() aggFuncs?: { [key: string]: any };
  @Input() functionsReadOnly?: boolean;

  // Range Selection
  @Input() enableRangeSelection?: boolean;
  @Input() enableRangeHandle?: boolean;
  @Input() enableFillHandle?: boolean;
  @Input() suppressClearOnFillReduction?: boolean;

  // Clipboard
  @Input() suppressCopyRowsToClipboard?: boolean;
  @Input() suppressLastEmptyLineOnPaste?: boolean;
  @Input() clipboardDelimiter?: string;
  @Input() suppressClipboardApi?: boolean;

  // Misc
  @Input() suppressFocusAfterRefresh?: boolean;
  @Input() suppressScrollOnNewData?: boolean;
  @Input() suppressPropertyNamesCheck?: boolean;
  @Input() suppressTouch?: boolean;
  @Input() suppressAsyncEvents?: boolean;
  @Input() suppressBrowserResizeObserver?: boolean;
  @Input() suppressMiddleClickScrolls?: boolean;
  @Input() suppressPreventDefaultOnMouseWheel?: boolean;
  @Input() suppressMenuHide?: boolean;
  @Input() suppressColumnMoveAnimation?: boolean;
  @Input() suppressRowHoverHighlight?: boolean;
  @Input() suppressRowTransform?: boolean;
  @Input() suppressDragLeaveHidesColumns?: boolean;
  @Input() suppressFieldDotNotation?: boolean;
  @Input() suppressChangeDetection?: boolean;

  // Export
  @Input() suppressCsvExport?: boolean;
  @Input() suppressExcelExport?: boolean;
  @Input() excelStyles?: any[];
  @Input() defaultCsvExportParams?: any;
  @Input() defaultExcelExportParams?: any;

  // Internationalization
  @Input() localeText?: { [key: string]: string };

  // Row Styling
  @Input() rowClass?: string | string[];
  @Input() rowClassRules?: RowClassRules<T>;
  @Input() rowStyle?: { [key: string]: string };
  @Input() getRowStyle?: ((params: RowClassParams<T>) => RowStyle);
  @Input() getRowClass?: ((params: RowClassParams<T>) => string | string[]);

  // Toolbar
  @Input() showToolbar: boolean = true;
  @Input() title: string = '';
  @Input() subtitle: string = '';
  @Input() showColumnManager: boolean = true;
  @Input() showExport: boolean = true;
  /** Excel export needs ag-grid-enterprise, so it is off by default. */
  @Input() showExcelExport: boolean = false;
  @Input() showRefresh: boolean = true;
  @Input() customToolbarActions: Array<{
    id: string;
    label: string;
    icon?: string;
    handler: (event: Event) => void;
    primary?: boolean;
    disabled?: boolean;
    showLabel?: boolean;
  }> = [];

  // Status Bar
  @Input() showStatusBar: boolean = true;
  @Input() lastUpdated: string = '';

  // Pagination Controls
  @Input() showPaginationControls: boolean = true;

  // Loading/Error/Empty States
  @Input() loading: boolean = false;
  @Input() loadingText: string = '';
  @Input() error: string = '';
  @Input() showRetry: boolean = true;
  @Input() emptyText: string = '';
  @Input() emptyAction: { label: string; handler: (event: Event) => void } | null = null;

  // Theme
  @Input() theme?: AgGridTableTheme;
  /** CSS height of the whole component. */
  @Input() height: string = '500px';

  // Outputs - Grid Events
  @Output() gridReady = new EventEmitter<GridReadyEvent<T>>();
  @Output() gridPreDestroyed = new EventEmitter<void>();
  @Output() gridSizeChanged = new EventEmitter<GridSizeChangedEvent>();
  @Output() viewportChanged = new EventEmitter<ViewportChangedEvent>();
  @Output() bodyScroll = new EventEmitter<BodyScrollEvent>();
  @Output() componentStateChanged = new EventEmitter<ComponentStateChangedEvent>();
  @Output() firstDataRendered = new EventEmitter<FirstDataRenderedEvent>();
  @Output() modelUpdated = new EventEmitter<ModelUpdatedEvent>();
  @Output() virtualRowRemoved = new EventEmitter<VirtualRowRemovedEvent>();

  // Outputs - Row Events
  @Output() rowClicked = new EventEmitter<RowClickedEvent<T>>();
  @Output() rowDoubleClicked = new EventEmitter<RowDoubleClickedEvent<T>>();
  @Output() cellClicked = new EventEmitter<CellClickedEvent<T>>();
  @Output() cellDoubleClicked = new EventEmitter<CellDoubleClickedEvent<T>>();
  @Output() cellMouseDown = new EventEmitter<CellMouseDownEvent<T>>();
  @Output() cellMouseOver = new EventEmitter<CellMouseOverEvent<T>>();
  @Output() cellMouseOut = new EventEmitter<CellMouseOutEvent<T>>();
  @Output() cellContextMenu = new EventEmitter<CellContextMenuEvent<T>>();
  @Output() cellKeyDown = new EventEmitter<CellKeyDownEvent<T> | FullWidthCellKeyDownEvent<T>>();
  @Output() cellFocused = new EventEmitter<CellFocusedEvent<T>>();
  @Output() cellEditingStarted = new EventEmitter<CellEditingStartedEvent<T>>();
  @Output() cellEditingStopped = new EventEmitter<CellEditingStoppedEvent<T>>();
  @Output() cellValueChanged = new EventEmitter<CellValueChangedEvent<T>>();
  @Output() rowSelected = new EventEmitter<RowSelectedEvent<T>>();
  @Output() selectionChanged = new EventEmitter<SelectionChangedEvent<T>>();

  // Outputs - Column Events
  @Output() columnResized = new EventEmitter<ColumnResizedEvent>();
  @Output() columnMoved = new EventEmitter<ColumnMovedEvent>();
  @Output() columnVisible = new EventEmitter<ColumnVisibleEvent>();
  @Output() columnPinned = new EventEmitter<ColumnPinnedEvent>();
  @Output() columnGroupOpened = new EventEmitter<ColumnGroupOpenedEvent>();
  @Output() columnRowGroupChanged = new EventEmitter<ColumnRowGroupChangedEvent>();
  @Output() columnPivotChanged = new EventEmitter<ColumnPivotChangedEvent>();
  @Output() columnValueChanged = new EventEmitter<ColumnValueChangedEvent>();
  @Output() columnEverythingChanged = new EventEmitter<ColumnEverythingChangedEvent>();
  @Output() newColumnsLoaded = new EventEmitter<NewColumnsLoadedEvent>();
  @Output() displayedColumnsChanged = new EventEmitter<DisplayedColumnsChangedEvent>();

  // Outputs - Sort/Filter
  @Output() sortChanged = new EventEmitter<SortChangedEvent>();
  @Output() filterChanged = new EventEmitter<FilterChangedEvent>();
  @Output() filterModified = new EventEmitter<FilterModifiedEvent>();

  // Outputs - Data
  @Output() rowGroupOpened = new EventEmitter<RowGroupOpenedEvent>();
  @Output() pivotModeChanged = new EventEmitter<boolean>();

  // Outputs - Pagination
  @Output() paginationChanged = new EventEmitter<PaginationChangedEvent>();

  // Outputs - Drag
  @Output() dragStarted = new EventEmitter<DragStartedEvent>();
  @Output() dragStopped = new EventEmitter<DragStoppedEvent>();
  @Output() rowDragEnter = new EventEmitter<RowDragEnterEvent>();
  @Output() rowDragLeave = new EventEmitter<RowDragLeaveEvent>();
  @Output() rowDragMove = new EventEmitter<RowDragEvent>();
  @Output() rowDragEnd = new EventEmitter<RowDragEndEvent>();

  // Outputs - Tooltip
  @Output() tooltipShow = new EventEmitter<TooltipShowEvent>();
  @Output() tooltipHide = new EventEmitter<TooltipHideEvent>();

  // Outputs - Context Menu
  @Output() contextMenu = new EventEmitter<CellContextMenuEvent>();

  // Outputs - Custom
  @Output() refresh = new EventEmitter<void>();
  @Output() retry = new EventEmitter<void>();
  @Output() exportCsvEvent = new EventEmitter<void>();
  @Output() exportExcelEvent = new EventEmitter<void>();
  @Output() columnManagerChange = new EventEmitter<AgGridTableColumn<T>[]>();

  // Internal state
  gridApi: GridApi<T> | null = null;
  initialOptions?: GridOptions<T>;
  gridColumnDefs: (ColDef<T> | ColGroupDef<T>)[] = [];
  rootThemeStyles: Record<string, string> = {};
  gridThemeStyles: Record<string, string> = {};
  columnManagerOpen: boolean = false;
  exportMenuOpen: boolean = false;
  columnManagerGroups: ColumnManagerGroup[] = [];
  selectedCount: number = 0;
  rowCount: number = 0;
  currentPage: number = 1;
  totalPages: number = 1;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['columnDefs']) {
      this.gridColumnDefs = this.toGridColumnDefs(this.columnDefs ?? []);
    }
    if (changes['theme']) {
      this.applyTheme();
    }
    if (!this.initialOptions) {
      this.initialOptions = this.buildOptions();
      return;
    }
    this.syncOptions(changes);
  }

  /** Precedence: wrapper defaults, then `gridOptions`, then individual inputs. */
  private buildOptions(): GridOptions<T> {
    const options: Record<string, unknown> = {
      rowHeight: this.resolveRowHeight(),
      headerHeight: this.resolveHeaderHeight(),
      ...this.gridOptions,
    };
    for (const key of PASSTHROUGH) {
      if (this[key] !== undefined) options[key] = this[key];
    }
    if (this.rowHeight !== undefined) options['rowHeight'] = this.rowHeight;
    if (this.headerHeight !== undefined) options['headerHeight'] = this.headerHeight;
    options['rowSelection'] = this.resolveRowSelection();
    // The wrapper renders its own pagination and state overlays.
    options['suppressPaginationPanel'] = true;
    options['paginationPageSizeSelector'] = false;
    options['suppressNoRowsOverlay'] = true;
    options['loading'] = false;
    return options as GridOptions<T>;
  }

  /** AG Grid reads `gridOptions` once, so later input changes go through the API. */
  private syncOptions(changes: SimpleChanges): void {
    const api = this.gridApi;
    if (!api) {
      this.initialOptions = this.buildOptions();
      return;
    }
    const set = (key: string, value: unknown) => api.setGridOption(key as any, value as any);
    let redraw = false;

    for (const key of PASSTHROUGH) {
      if (changes[key]) {
        set(key, this[key]);
        redraw ||= /^(rowClass|rowStyle|getRow(Class|Style))/.test(key);
      }
    }
    if (SELECTION_INPUTS.some(key => changes[key])) {
      set('rowSelection', this.resolveRowSelection());
    }
    if (changes['compact'] || changes['rowHeight'] || changes['theme']) {
      set('rowHeight', this.resolveRowHeight());
      api.resetRowHeights();
    }
    if (changes['compact'] || changes['headerHeight'] || changes['theme']) {
      set('headerHeight', this.resolveHeaderHeight());
    }
    if (redraw) api.redrawRows();
  }

  private resolveRowHeight(): number {
    return this.rowHeight ?? (this.compact ? 32 : parseInt(this.theme?.spacing.rowHeight ?? '40', 10));
  }

  private resolveHeaderHeight(): number {
    return this.headerHeight ?? (this.compact ? 32 : parseInt(this.theme?.spacing.headerHeight ?? '40', 10));
  }

  private resolveRowSelection(): RowSelectionOptions<T> | 'single' | 'multiple' | undefined {
    const value = this.rowSelection;
    if (typeof value === 'object') return value;
    if (value === undefined && this.gridOptions?.rowSelection) return this.gridOptions.rowSelection;

    const shared = {
      checkboxes: false,
      enableClickSelection: !this.suppressRowClickSelection,
      isRowSelectable: this.isRowSelectable,
    };
    if (value !== 'multiple') return { mode: 'singleRow', ...shared };
    return {
      mode: 'multiRow',
      ...shared,
      headerCheckbox: false,
      enableSelectionWithoutKeys: this.rowMultiSelectWithClick ?? false,
      groupSelects: this.groupSelectsChildren ? 'descendants' : 'self',
    };
  }

  /** `headerGroup` is ours (column manager grouping), so keep it away from AG Grid. */
  private toGridColumnDefs(defs: AgGridTableColumn<T>[]): (ColDef<T> | ColGroupDef<T>)[] {
    return defs.map(({ headerGroup, children, ...def }) =>
      (children ? { ...def, children: this.toGridColumnDefs(children) } : def) as ColDef<T>
    );
  }

  private applyTheme(): void {
    const theme = this.theme;
    if (!theme) {
      this.rootThemeStyles = {};
      this.gridThemeStyles = {};
      return;
    }
    const { colors, typography, borderRadius } = theme;
    this.rootThemeStyles = {
      '--appcore-table-background': colors.background,
      '--appcore-table-surface': colors.headerBackground,
      '--appcore-table-text': colors.headerForeground,
      '--appcore-table-border': colors.borderColor,
      'border-radius': borderRadius,
      'font-family': typography.fontFamily,
    };
    this.gridThemeStyles = {
      '--ag-background-color': colors.background,
      '--ag-foreground-color': colors.foreground,
      '--ag-data-color': colors.foreground,
      '--ag-header-background-color': colors.headerBackground,
      '--ag-header-foreground-color': colors.headerForeground,
      '--ag-odd-row-background-color': this.striped ? colors.headerBackground : colors.background,
      '--ag-row-hover-color': colors.rowHoverBackground,
      '--ag-selected-row-background-color': colors.rowSelectedBackground,
      '--ag-border-color': colors.borderColor,
      '--ag-row-border-color': colors.gridLinesColor,
      '--ag-active-color': colors.primaryColor,
      '--ag-font-family': typography.fontFamily,
      '--ag-font-size': typography.fontSize,
      '--appcore-table-header-font-size': typography.headerFontSize,
      '--appcore-table-header-font-weight': typography.headerFontWeight,
      '--appcore-table-selected-text': colors.rowSelectedForeground,
    };
  }

  // Grid events that also update wrapper state
  onGridReady(event: GridReadyEvent<T>): void {
    this.gridApi = event.api;
    this.refreshState();
    this.gridReady.emit(event);
  }

  onGridPreDestroyed(): void {
    this.gridApi = null;
    this.gridPreDestroyed.emit();
  }

  onModelUpdated(event: ModelUpdatedEvent): void {
    this.refreshState();
    this.modelUpdated.emit(event);
  }

  onRowSelected(event: RowSelectedEvent<T>): void {
    this.rowSelected.emit(event);
  }

  onSelectionChanged(event: SelectionChangedEvent<T>): void {
    this.updateSelectionCount();
    this.selectionChanged.emit(event);
  }

  onPaginationChanged(event: PaginationChangedEvent): void {
    this.updatePaginationInfo();
    this.paginationChanged.emit(event);
  }

  onDisplayedColumnsChanged(event: DisplayedColumnsChangedEvent): void {
    this.displayedColumnsChanged.emit(event);
  }

  onCellContextMenu(event: CellContextMenuEvent<T>): void {
    this.cellContextMenu.emit(event);
    this.contextMenu.emit(event);
  }

  get isEmpty(): boolean {
    const clientSide = (this.rowModelType ?? this.gridOptions?.rowModelType ?? 'clientSide') === 'clientSide';
    return clientSide && !this.loading && !this.error && !this.rowData?.length && this.rowCount === 0;
  }

  get rowCountText(): string {
    return `${this.rowCount.toLocaleString()} row${this.rowCount === 1 ? '' : 's'}`;
  }

  get pageSizeOptions(): number[] {
    return [...new Set([...this.paginationPageSizeSelector, this.paginationPageSize])].sort((a, b) => a - b);
  }

  private refreshState(): void {
    this.rowCount = this.gridApi?.getDisplayedRowCount() ?? 0;
    this.updatePaginationInfo();
    this.updateSelectionCount();
  }

  // Toolbar Actions
  toggleColumnManager(): void {
    this.columnManagerOpen = !this.columnManagerOpen;
    this.exportMenuOpen = false;
    if (this.columnManagerOpen) this.buildColumnManagerGroups();
  }

  closeColumnManager(): void {
    this.columnManagerOpen = false;
  }

  onOverlayClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) this.closeColumnManager();
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.exportMenuOpen = false;
    this.columnManagerOpen = false;
  }

  @HostListener('document:click', ['$event.target'])
  onDocumentClick(target: Node): void {
    if (this.exportMenuOpen && !this.exportMenu?.nativeElement.contains(target)) {
      this.exportMenuOpen = false;
    }
  }

  /** Read from the grid so the panel reflects its current visibility and order. */
  private buildColumnManagerGroups(): void {
    const groups = new Map<string, ColumnManagerGroup>();
    const headerGroups = new Map(
      (this.columnDefs ?? []).map(def => [def.colId ?? def.field, def.headerGroup])
    );

    for (const column of this.gridApi?.getAllGridColumns() ?? []) {
      const def = column.getColDef();
      if (def.suppressColumnsToolPanel) continue;

      const id = column.getColId();
      const parent = column.getOriginalParent();
      const label =
        (parent && !parent.isPadding() ? parent.getColGroupDef()?.headerName : undefined) ??
        headerGroups.get(id) ??
        'Columns';

      if (!groups.has(label)) groups.set(label, { id: label, label, columns: [] });
      groups.get(label)!.columns.push({
        id,
        label: def.headerName ?? def.field ?? id,
        visible: column.isVisible(),
        locked: !!(def.lockVisible || def.lockPosition),
      });
    }

    this.columnManagerGroups = [...groups.values()];
  }

  onColumnManagerApply(groups: ColumnManagerGroup[]): void {
    if (!this.gridApi) return;

    this.gridApi.applyColumnState({
      state: groups.flatMap(group => group.columns.map(col => ({ colId: col.id, hide: !col.visible }))),
      applyOrder: true,
    });
    this.columnManagerChange.emit((this.gridApi.getColumnDefs() ?? []) as AgGridTableColumn<T>[]);
    this.closeColumnManager();
  }

  toggleExportMenu(): void {
    this.exportMenuOpen = !this.exportMenuOpen;
    this.columnManagerOpen = false;
  }

  exportCsv(): void {
    if (!this.gridApi) return;
    this.gridApi.exportDataAsCsv(this.defaultCsvExportParams);
    this.exportCsvEvent.emit();
    this.exportMenuOpen = false;
  }

  exportExcel(): void {
    if (!this.gridApi) return;
    this.gridApi.exportDataAsExcel(this.defaultExcelExportParams);
    this.exportExcelEvent.emit();
    this.exportMenuOpen = false;
  }

  onRefresh(): void {
    this.refresh.emit();
  }

  onRetry(): void {
    this.retry.emit();
  }

  // Pagination Controls
  updatePaginationInfo(): void {
    const api = this.gridApi;
    const paged = !!api && this.pagination;
    this.totalPages = paged ? Math.max(api.paginationGetTotalPages(), 1) : 1;
    this.currentPage = paged ? Math.min(api.paginationGetCurrentPage() + 1, this.totalPages) : 1;
  }

  goToFirstPage(): void {
    this.gridApi?.paginationGoToFirstPage();
  }

  goToPreviousPage(): void {
    this.gridApi?.paginationGoToPreviousPage();
  }

  goToNextPage(): void {
    this.gridApi?.paginationGoToNextPage();
  }

  goToLastPage(): void {
    this.gridApi?.paginationGoToLastPage();
  }

  goToPage(input: HTMLInputElement): void {
    const page = Math.min(Math.max(Math.trunc(Number(input.value)) || 1, 1), this.totalPages);
    input.value = String(page);
    this.gridApi?.paginationGoToPage(page - 1);
  }

  onPageSizeChange(size: number): void {
    this.paginationPageSize = size;
  }

  updateSelectionCount(): void {
    this.selectedCount = this.gridApi?.getSelectedRows().length ?? 0;
  }

  // Public API Methods
  getGridApi(): GridApi<T> | null {
    return this.gridApi;
  }

  refreshGrid(): void {
    this.gridApi?.refreshCells({ force: true });
  }

  autoSizeColumns(): void {
    this.gridApi?.autoSizeAllColumns();
  }

  setColumnVisible(colId: string, visible: boolean): void {
    this.gridApi?.setColumnsVisible([colId], visible);
  }

  setColumnPinned(colId: string, pinned: 'left' | 'right' | null): void {
    this.gridApi?.setColumnsPinned([colId], pinned);
  }

  getSelectedRows(): T[] {
    return this.gridApi?.getSelectedRows() ?? [];
  }

  selectAll(): void {
    this.gridApi?.selectAll();
  }

  deselectAll(): void {
    this.gridApi?.deselectAll();
  }

  setRowData(rowData: T[]): void {
    this.gridApi?.setGridOption('rowData', rowData);
  }

  addRowData(rowData: T[]): void {
    this.gridApi?.applyTransaction({ add: rowData });
  }

  updateRowData(rowData: T[]): void {
    this.gridApi?.applyTransaction({ update: rowData });
  }

  removeRowData(rowData: T[]): void {
    this.gridApi?.applyTransaction({ remove: rowData });
  }
}
