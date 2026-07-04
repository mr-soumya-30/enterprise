/**
 * GLOBAL APPLICATION LIFECYCLE VARIABLE SCOPE STORAGE MATRICES
 */
let databaseInstance = null;
let memoryCacheArray = [];
let internalActiveUserSessionToken = null;

const STORAGE_CONFIG = {
    dbName: "EnterpriseAssetDatabaseEngine",
    dbVersion: 1,
    storeName: "ledger_records_object_store",
    sessionTokenKey: "sys_session_security_token_str"
};

/**
 * APPLICATION SYSTEM INITIALIZATION ENTRY TRIGGER POINT
 */
document.addEventListener('DOMContentLoaded', () => {
    initializeIndexedDatabaseEngine();
    verifyActiveSessionTokenState();
});

/**
 * INDEXEDDB RELATIONAL TRANSACTION DATASTORE ARCHITECTURE ROUTINES
 */
function initializeIndexedDatabaseEngine() {
    if (!window.indexedDB) {
        alert("Critical Error: Web Storage Engine IndexedDB unallocated or restricted inside current environment browser configs.");
        return;
    }

    const databaseConnectionRequest = indexedDB.open(STORAGE_CONFIG.dbName, STORAGE_CONFIG.dbVersion);

    databaseConnectionRequest.onupgradeneeded = function(event) {
        const operationalDBInstance = event.target.result;
        if (!operationalDBInstance.objectStoreNames.contains(STORAGE_CONFIG.storeName)) {
            operationalDBInstance.createObjectStore(STORAGE_CONFIG.storeName, { 
                keyPath: "id", 
                autoIncrement: true 
            });
        }
    };

    databaseConnectionRequest.onsuccess = function(event) {
        databaseInstance = event.target.result;
        // If user authenticated previously, download active data array elements straight to view engine
        if (internalActiveUserSessionToken) {
            synchronizeMemoryCacheFromDatabaseStore();
        }
    };

    databaseConnectionRequest.onerror = function(event) {
        console.error("Critical System Registry Database Open Fault Encountered:", event.target.errorCode);
    };
}

/**
 * GLOBAL DATA PIPELINE SYNCHRONIZATION ALGORITHMS
 */
function synchronizeMemoryCacheFromDatabaseStore() {
    if (!databaseInstance) return;

    const structuredDataTransaction = databaseInstance.transaction([STORAGE_CONFIG.storeName], "readonly");
    const dataStorageObjectStore = structuredDataTransaction.objectStore(STORAGE_CONFIG.storeName);
    const dataBulkFetchQueryRequest = dataStorageObjectStore.getAll();

    dataBulkFetchQueryRequest.onsuccess = function(event) {
        memoryCacheArray = event.target.result || [];
        executeCentralAnalyticsCompilationEngine();
        executeLedgerDataPipelineMapping();
    };

    dataBulkFetchQueryRequest.onerror = function(event) {
        console.error("Error executing dynamic memory sync protocol:", event.target.errorCode);
    };
}

/**
 * STATE ROUTING MANAGEMENT UTILITIES ENGINE
 */
function navigateRoute(targetViewIdentityIdentifier) {
    // Authentication Guard Middleware Loop Statements
    if (!internalActiveUserSessionToken && targetViewIdentityIdentifier !== 'login') {
        targetViewIdentityIdentifier = 'login';
    }

    // Interface Control Visibility Matrix Setup Rules
    const viewDomElementsCollection = document.querySelectorAll('.view-frame');
    viewDomElementsCollection.forEach(viewDOMNode => {
        viewDOMNode.classList.remove('active-view');
    });

    const targetingDestinationViewNode = document.getElementById(`view-${targetViewIdentityIdentifier}`);
    if (targetingDestinationViewNode) {
        targetingDestinationViewNode.classList.add('active-view');
    }

    // Sync Header Navigation Link Presentation Component Displays
    const navigationTabButtonsCollection = document.querySelectorAll('.nav-link-btn');
    navigationTabButtonsCollection.forEach(navBtn => {
        if (navBtn.getAttribute('data-route') === targetViewIdentityIdentifier) {
            navBtn.classList.add('bg-slate-900', 'text-white');
            navBtn.classList.remove('text-slate-600', 'hover:bg-slate-50');
        } else {
            navBtn.classList.remove('bg-slate-900', 'text-white');
            navBtn.classList.add('text-slate-600', 'hover:bg-slate-50');
        }
    });

    // Run execution sync metrics rules logic block routines if navigation is explicitly targeting relevant outputs
    if (targetViewIdentityIdentifier === 'dashboard') {
        executeCentralAnalyticsCompilationEngine();
    } else if (targetViewIdentityIdentifier === 'ledger') {
        executeLedgerDataPipelineMapping();
    }
}

function toggleMobileMenuDrawer() {
    const drawerContainerNodeElement = document.getElementById('mobile-menu-drawer');
    if(drawerContainerNodeElement.classList.contains('hidden')) {
        drawerContainerNodeElement.classList.remove('hidden');
    } else {
        drawerContainerNodeElement.classList.add('hidden');
    }
}

/**
 * CORE AUTHENTICATION SECURITY DOMAIN GATEWAY SEQUENCES
 */
function processAuthenticationSequence(event) {
    event.preventDefault();
    
    const emailInputStringVal = document.getElementById('login-email').value.trim();
    const passwordInputStringVal = document.getElementById('login-password').value;
    const errorBannerDOMContainerNode = document.getElementById('auth-error-feedback');
    const errorStringTargetNodeSpan = document.getElementById('auth-error-msg-target');

    errorBannerDOMContainerNode.classList.add('hidden');

    // Static Corporate Access Control Credentials Check Rules (Mock validation)
    if (emailInputStringVal === "admin@enterprise.local" && passwordInputStringVal === "password123") {
        // Generate and store dynamic session crypto-tokens mock state data string variables
        const generatedSimulationTokenHash = "sys_tok_alpha_7781_" + btoa(emailInputStringVal) + "_" + Date.now();
        internalActiveUserSessionToken = generatedSimulationTokenHash;
        
        if (document.getElementById('auth-remember-token').checked) {
            localStorage.setItem(STORAGE_CONFIG.sessionTokenKey, generatedSimulationTokenHash);
        }

        document.getElementById('session-username-display').innerText = emailInputStringVal;
        
        // Unhide Core Web Frame Containers Elements Layout Columns
        document.getElementById('global-app-header').classList.remove('hidden');
        document.getElementById('global-analytical-footer').classList.remove('hidden');

        synchronizeMemoryCacheFromDatabaseStore();
        navigateRoute('dashboard');
    } else {
        errorStringTargetNodeSpan.innerText = "Security violation: Access credentials parameter matching failure occurred.";
        errorBannerDOMContainerNode.classList.remove('hidden');
        errorBannerDOMContainerNode.classList.add('flex');
    }
}

function verifyActiveSessionTokenState() {
    const savedSessionRecoveryToken = localStorage.getItem(STORAGE_CONFIG.sessionTokenKey);
    if (savedSessionRecoveryToken) {
        internalActiveUserSessionToken = savedSessionRecoveryToken;
        document.getElementById('global-app-header').classList.remove('hidden');
        document.getElementById('global-analytical-footer').classList.remove('hidden');
        // Navigate directly into layout workflow operations space dashboard
        setTimeout(() => { navigateRoute('dashboard'); }, 50);
    } else {
        navigateRoute('login');
    }
}

function triggerLogoutSequence() {
    internalActiveUserSessionToken = null;
    localStorage.removeItem(STORAGE_CONFIG.sessionTokenKey);
    
    // Clean dynamic form content registries entries
    document.getElementById('auth-gate-form').reset();
    document.getElementById('global-app-header').classList.add('hidden');
    document.getElementById('global-analytical-footer').classList.add('hidden');
    
    navigateRoute('login');
}

/**
 * ASSET REGISTRY MANAGEMENT PROTOCOLS & USER INPUT INTERCEPTORS
 */
function processFormSubmissionHandler(event) {
    event.preventDefault();

    const itemNameStr = document.getElementById('input-item-name').value.trim();
    const itemPriceFloat = parseFloat(document.getElementById('input-item-price').value);
    const itemQtyInt = parseInt(document.getElementById('input-item-qty').value);
    const itemCategoryStr = document.getElementById('input-item-category').value;
    const itemNotesStr = document.getElementById('input-item-notes').value.trim();
    const successAlertNodeBlock = document.getElementById('entry-success-alert');

    // Intake Validation Guard Logic Statement Block
    if (!itemNameStr || isNaN(itemPriceFloat) || itemPriceFloat <= 0 || isNaN(itemQtyInt) || itemQtyInt <= 0) {
        alert("Validation Exception: Input parameter formatting constraints corrupted.");
        return;
    }

    const dataAssetPackageRecord = {
        name: itemNameStr,
        price: itemPriceFloat,
        qty: itemQtyInt,
        category: itemCategoryStr,
        notes: itemNotesStr ? itemNotesStr : "No technical notations specified.",
        timestamp: Date.now(),
        acquired: false
    };

    if (!databaseInstance) {
        alert("Database Exception Connection Instance Fault: Unable to write data logs.");
        return;
    }

    const assetWriteTransaction = databaseInstance.transaction([STORAGE_CONFIG.storeName], "readwrite");
    const assetObjectStoreTarget = assetWriteTransaction.objectStore(STORAGE_CONFIG.storeName);
    const assetCreationDBExecutionQuery = assetObjectStoreTarget.add(dataAssetPackageRecord);

    assetCreationDBExecutionQuery.onsuccess = function() {
        // Force operational memory array context state alignment update parameters sync
        synchronizeMemoryCacheFromDatabaseStore();
        
        // Clear input structures back down to factory state baselines
        document.getElementById('view-entry-form').reset();
        document.getElementById('input-item-qty').value = 1;

        // Trigger dynamic success pop notification feedback to tracking screen layout workspace UI
        successAlertNodeBlock.classList.remove('hidden');
        successAlertNodeBlock.classList.add('flex');
        
        setTimeout(() => {
            successAlertNodeBlock.classList.add('hidden');
            successAlertNodeBlock.classList.remove('flex');
        }, 4000);
    };

    assetCreationDBExecutionQuery.onerror = function(event) {
        console.error("Critical: Execution fault recorded writing into local store node schema:", event.target.errorCode);
    };
}

/**
 * LIVE RECORD TRANSITION MANAGEMENT & PURGE SUB-ROUTINES
 */
function toggleRecordAllocationStateInDB(recordUniquePrimaryKeyID, currentAcquisitionBooleanStateStatusValue) {
    if (!databaseInstance) return;

    const recordsModificationTransaction = databaseInstance.transaction([STORAGE_CONFIG.storeName], "readwrite");
    const structuralRecordsObjectStore = recordsModificationTransaction.objectStore(STORAGE_CONFIG.storeName);
    const individualRecordLookupQuery = structuralRecordsObjectStore.get(recordUniquePrimaryKeyID);

    individualRecordLookupQuery.onsuccess = function(event) {
        const targetedDataRecordObject = event.target.result;
        targetedDataRecordObject.acquired = !currentAcquisitionBooleanStateStatusValue;
        
        const dbSaveMutationUpdateExecutionQuery = structuralRecordsObjectStore.put(targetedDataRecordObject);
        dbSaveMutationUpdateExecutionQuery.onsuccess = function() {
            synchronizeMemoryCacheFromDatabaseStore();
        };
    };
}

function executeIndividualRecordPurgeSequence(recordUniquePrimaryKeyID) {
    if (!databaseInstance) return;
    if (!confirm("Are you sure you want to remove this item from the database?")) return;

    const itemDestructionTransaction = databaseInstance.transaction([STORAGE_CONFIG.storeName], "readwrite");
    const itemDestructionObjectStore = itemDestructionTransaction.objectStore(STORAGE_CONFIG.storeName);
    const itemDestructionQueryExecution = itemDestructionObjectStore.delete(recordUniquePrimaryKeyID);

    itemDestructionQueryExecution.onsuccess = function() {
        synchronizeMemoryCacheFromDatabaseStore();
    };
}

function purgeEntireDatabaseStorage() {
    if (!databaseInstance) return;
    if (!confirm("CRITICAL WARNING: You are about to wipe the entire database store. This action cannot be undone. Proceed?")) return;

    const masterTrashingTransaction = databaseInstance.transaction([STORAGE_CONFIG.storeName], "readwrite");
    const masterTrashingObjectStore = masterTrashingTransaction.objectStore(STORAGE_CONFIG.storeName);
    const structuralTruncateClearQueryExecution = masterTrashingObjectStore.clear();

    structuralTruncateClearQueryExecution.onsuccess = function() {
        synchronizeMemoryCacheFromDatabaseStore();
    };
}

/**
 * ADVANCED DATABASE FILTER GRID LIST RENDER COMPILATION PIPELINE
 */
function executeLedgerDataPipelineMapping() {
    const masterOutputGridTargetDOMElementNode = document.getElementById('master-ledger-rendering-grid');
    const systemEmptyScreenFallbackIllustrationNode = document.getElementById('ledger-empty-screen-state');

    // Capture extraction inputs filter values strings properties from DOM references positions
    const textFilterSearchQueryStringMatchValue = document.getElementById('filter-search-query').value.toLowerCase().trim();
    const selectedCategorySelectionDomainFilterValue = document.getElementById('filter-domain-category').value;
    const computationalSortingSequenceDirectionInstructionToken = document.getElementById('filter-sort-order').value;

    // Generate localized shallow data reference vector copy arrays variables
    let pipelineProcessingBufferDatasetArray = [...memoryCacheArray];

    // Filter Pipeline Stage 1: Search Queries Parsing Text Evaluation Constraints
    if (textFilterSearchQueryStringMatchValue) {
        pipelineProcessingBufferDatasetArray = pipelineProcessingBufferDatasetArray.filter(itemNode => 
            itemNode.name.toLowerCase().includes(textFilterSearchQueryStringMatchValue) ||
            itemNode.notes.toLowerCase().includes(textFilterSearchQueryStringMatchValue) ||
            itemNode.category.toLowerCase().includes(textFilterSearchQueryStringMatchValue)
        );
    }

    // Filter Pipeline Stage 2: Category Taxonomy Segment Mapping Filter Constraints
    if (selectedCategorySelectionDomainFilterValue !== "ALL") {
        pipelineProcessingBufferDatasetArray = pipelineProcessingBufferDatasetArray.filter(itemNode => 
            itemNode.category === selectedCategorySelectionDomainFilterValue
        );
    }

    // Filter Pipeline Stage 3: Sorting Array Data Matrices Execution Sequences 
    pipelineProcessingBufferDatasetArray.sort((alphaNode, betaNode) => {
        if (computationalSortingSequenceDirectionInstructionToken === "NEWEST") {
            return betaNode.timestamp - alphaNode.timestamp;
        } else if (computationalSortingSequenceDirectionInstructionToken === "OLDEST") {
            return alphaNode.timestamp - betaNode.timestamp;
                } else if (computationalSortingSequenceDirectionInstructionToken === "PRICE_DESC") {
            return (betaNode.price * betaNode.qty) - (alphaNode.price * alphaNode.qty);
        } else if (computationalSortingSequenceDirectionInstructionToken === "PRICE_ASC") {
            return (alphaNode.price * alphaNode.qty) - (betaNode.price * betaNode.qty);
        }
        return 0;
    });

    // UI Conditional Matrix Output Stream Rendering Interface Allocations Decisions Loop
    if (pipelineProcessingBufferDatasetArray.length === 0) {
        masterOutputGridTargetDOMElementNode.innerHTML = '';
        systemEmptyScreenFallbackIllustrationNode.classList.remove('hidden');
    } else {
        systemEmptyScreenFallbackIllustrationNode.classList.add('hidden');
        
        masterOutputGridTargetDOMElementNode.innerHTML = pipelineProcessingBufferDatasetArray.map(nodeItemElement => {
            const dynamicComputedNodeTotalValuationAmountPriceCost = nodeItemElement.price * nodeItemElement.qty;
            const dateFormattingInstanceObjectConverter = new Date(nodeItemElement.timestamp).toLocaleDateString('en-IN', {
                year: 'numeric', month: 'short', day: 'numeric'
            });

            return `
                <div class="bg-white border border-slate-200 p-5 rounded-2xl flex flex-col justify-between shadow-sm relative smooth-fade group hover:border-slate-300 hover:shadow-md transition-all duration-300 ${nodeItemElement.acquired ? 'bg-slate-50/70 border-slate-100 opacity-60' : ''}">
                    <div>
                        <div class="flex items-start justify-between gap-3">
                            <div class="truncate max-w-[65%]">
                                <span class="text-[9px] uppercase font-black tracking-widest text-slate-500 bg-slate-100 border border-slate-200/60 px-2 py-0.5 rounded-md">${nodeItemElement.category}</span>
                                <h4 class="font-bold text-slate-800 text-base truncate mt-2 ${nodeItemElement.acquired ? 'line-through text-slate-400' : ''}">${nodeItemElement.name}</h4>
                            </div>
                            <div class="text-right flex-shrink-0">
                                <span class="text-[9px] text-slate-400 uppercase tracking-wider font-extrabold block">Total Value</span>
                                <span class="font-black text-sm text-slate-900">₹${dynamicComputedNodeTotalValuationAmountPriceCost.toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
                            </div>
                        </div>
                        
                        <p class="text-xs text-slate-400 mt-2.5 bg-slate-50/50 p-2.5 rounded-lg border border-slate-100 italic line-clamp-2">${nodeItemElement.notes}</p>

                        <div class="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                            <span class="font-medium text-slate-400">Unit: ₹${nodeItemElement.price.toLocaleString('en-IN', {minimumFractionDigits: 2})}</span>
                            <span class="font-bold bg-slate-100 border border-slate-200/40 px-2 py-0.5 rounded text-slate-600">Amount: ${nodeItemElement.qty}</span>
                        </div>
                    </div>

                    <div class="flex items-center gap-2 mt-4 pt-2 border-t border-slate-50">
                        <span class="text-[9px] font-bold text-slate-400 uppercase tracking-wide"><i class="fa-regular fa-calendar-days mr-0.5"></i> ${dateFormattingInstanceObjectConverter}</span>
                        <div class="flex gap-1.5 flex-1 justify-end">
                            <button onclick="toggleRecordAllocationStateInDB(${nodeItemElement.id}, ${nodeItemElement.acquired})" class="text-[11px] py-1.5 px-3 rounded-xl font-bold transition-all duration-150 flex items-center justify-center gap-1 border ${nodeItemElement.acquired ? 'bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100' : 'bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-600'}" title="Toggle Target Status">
                                <i class="fa-solid ${nodeItemElement.acquired ? 'fa-circle-check text-emerald-500' : 'fa-circle text-slate-300'}"></i> ${nodeItemElement.acquired ? 'Acquired' : 'Acquire'}
                            </button>
                            <button onclick="executeIndividualRecordPurgeSequence(${nodeItemElement.id})" class="bg-slate-50 hover:bg-rose-50 text-slate-400 hover:text-rose-600 transition-all duration-150 h-8 w-8 border border-slate-200 rounded-xl flex items-center justify-center text-xs" title="Purge Record Row">
                                <i class="fa-solid fa-trash-can"></i>
                            </button>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }
}

/**
 * COMPLEX GLOBAL ARITHMETIC AGGREGATION & GRAPHICAL PROGRESS MATRIX PARSER
 */
function executeCentralAnalyticsCompilationEngine() {
    const rawUniqueItemsArrayLengthCount = memoryCacheArray.length;
    
    // Multi-variable mathematical accumulators reduction sequences Loops
    const globalAccumulatedUnitsVolumeSum = memoryCacheArray.reduce((acc, currentItemNode) => acc + currentItemNode.qty, 0);
    const globalAccumulatedGrossFinancialValuationSum = memoryCacheArray.reduce((acc, currentItemNode) => acc + (currentItemNode.price * currentItemNode.qty), 0);
    
    const financialValuationAcquiredStateSubsetSum = memoryCacheArray
        .filter(itemNode => itemNode.acquired === true)
        .reduce((acc, currentItemNode) => acc + (currentItemNode.price * currentItemNode.qty), 0);

    // Compute dynamic ratio mathematical percentage values indicators allocations
    let quantitativeAcquisitionRatioPercentageOutputIntegerVal = 0;
    if (globalAccumulatedGrossFinancialValuationSum > 0) {
        quantitativeAcquisitionRatioPercentageOutputIntegerVal = Math.round((financialValuationAcquiredStateSubsetSum / globalAccumulatedGrossFinancialValuationSum) * 100);
    }

    // Extreme value dynamic parsing algorithmic block rules checks
    let absoluteHighestValuationRecordNode = { name: 'N/A', calculatedTotalValue: 0 };
    let absoluteLowestValuationRecordNode = { name: 'N/A', calculatedTotalValue: Infinity };
    let linearValueAggregationSumCounter = 0;

    memoryCacheArray.forEach(itemLoopNode => {
        const combinedItemNodeEvaluationValueCost = itemLoopNode.price * itemLoopNode.qty;
        linearValueAggregationSumCounter += itemLoopNode.price;

        if (combinedItemNodeEvaluationValueCost > absoluteHighestValuationRecordNode.calculatedTotalValue) {
            absoluteHighestValuationRecordNode = { name: itemLoopNode.name, calculatedTotalValue: combinedItemNodeEvaluationValueCost };
        }
        if (combinedItemNodeEvaluationValueCost < absoluteLowestValuationRecordNode.calculatedTotalValue) {
            absoluteLowestValuationRecordNode = { name: itemLoopNode.name, calculatedTotalValue: combinedItemNodeEvaluationValueCost };
        }
    });

    if (absoluteLowestValuationRecordNode.calculatedTotalValue === Infinity) {
        absoluteLowestValuationRecordNode.calculatedTotalValue = 0;
    }

    const mathematicalArithmeticAverageCalculatedOutputPrice = rawUniqueItemsArrayLengthCount > 0 ? (linearValueAggregationSumCounter / rawUniqueItemsArrayLengthCount) : 0;

    // Bind Calculated System Data directly to DOM Workspace Text Node References
    // Part A: Global Shared Analytical Footer Grid Elements Nodes Binding
    document.getElementById('global-stat-count').innerText = rawUniqueItemsArrayLengthCount;
    document.getElementById('global-stat-qty').innerText = globalAccumulatedUnitsVolumeSum;
    document.getElementById('global-stat-total').innerText = '₹' + globalAccumulatedGrossFinancialValuationSum.toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2});
    document.getElementById('global-stat-highest').innerText = absoluteHighestValuationRecordNode.name !== 'N/A' ? `${absoluteHighestValuationRecordNode.name} (₹${absoluteHighestValuationRecordNode.calculatedTotalValue.toLocaleString('en-IN', {maximumFractionDigits: 0})})` : 'N/A';
    document.getElementById('global-stat-lowest').innerText = absoluteLowestValuationRecordNode.name !== 'N/A' ? `${absoluteLowestValuationRecordNode.name} (₹${absoluteLowestValuationRecordNode.calculatedTotalValue.toLocaleString('en-IN', {maximumFractionDigits: 0})})` : 'N/A';

    // Part B: Specific Dashboard View Analytics Desk Component Element Target Node Assignments
    document.getElementById('dash-unique-items').innerText = rawUniqueItemsArrayLengthCount;
    document.getElementById('dash-total-amount').innerText = globalAccumulatedUnitsVolumeSum;
    document.getElementById('dash-grand-total').innerText = '₹' + globalAccumulatedGrossFinancialValuationSum.toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2});
    document.getElementById('dash-acquired-total').innerText = '₹' + financialValuationAcquiredStateSubsetSum.toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2});
    document.getElementById('dash-acquired-percent').innerText = `${quantitativeAcquisitionRatioPercentageOutputIntegerVal}% of total requirements met`;

    document.getElementById('dash-high-name').innerText = absoluteHighestValuationRecordNode.name;
    document.getElementById('dash-high-val').innerText = '₹' + absoluteHighestValuationRecordNode.calculatedTotalValue.toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2});
    document.getElementById('dash-low-name').innerText = absoluteLowestValuationRecordNode.name;
    document.getElementById('dash-low-val').innerText = '₹' + absoluteLowestValuationRecordNode.calculatedTotalValue.toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2});
    document.getElementById('dash-avg-val').innerText = '₹' + mathematicalArithmeticAverageCalculatedOutputPrice.toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2});

    // Part C: Compute Category Domain Segment Layout Structural Progress Distribution Bar Metrics
    compileCategoryMetricsLayoutDistributionGauges(globalAccumulatedGrossFinancialValuationSum);
}

function compileCategoryMetricsLayoutDistributionGauges(globalLedgerValuationSumAmountParameter) {
    const trackingCategoryDistributionTargetContainerBoxNode = document.getElementById('category-distribution-container');
    
    // Initialization configuration definition blueprint matrices for taxonomies domains tracking elements
    const conceptualDefinedCategoriesDictionaryArray = [
        "Electronics Pipeline", "Fashion & Apparel", "Home Asset Reserves", "Logistics & Travel", "Unassigned Contingency"
    ];

    const standardCategoryHexColorAssociationsMap = {
        "Electronics Pipeline": "bg-slate-900",
        "Fashion & Apparel": "bg-indigo-600",
        "Home Asset Reserves": "bg-amber-600",
        "Logistics & Travel": "bg-emerald-600",
        "Unassigned Contingency": "bg-rose-600"
    };

    if(memoryCacheArray.length === 0) {
        trackingCategoryDistributionTargetContainerBoxNode.innerHTML = `<div class="text-xs font-medium text-slate-400 text-center py-6">No data entries available to track segment distributions.</div>`;
        return;
    }

    // Loop and calculate category subsets allocation metrics
    trackingCategoryDistributionTargetContainerBoxNode.innerHTML = conceptualDefinedCategoriesDictionaryArray.map(currentCategoryTaxonomyKey => {
        const categoryFilteredRecordsSubsetCollection = memoryCacheArray.filter(item => item.category === currentCategoryTaxonomyKey);
        const categoryCombinedFinancialValuationSum = categoryFilteredRecordsSubsetCollection.reduce((acc, entryItem) => acc + (entryItem.price * entryItem.qty), 0);
        
        let segmentPercentageShareIntegerOutputVal = 0;
        if (globalLedgerValuationSumAmountParameter > 0) {
            segmentPercentageShareIntegerOutputVal = Math.round((categoryCombinedFinancialValuationSum / globalLedgerValuationSumAmountParameter) * 100);
        }

        const visualBarColorThemeTailwindClassStringToken = standardCategoryHexColorAssociationsMap[currentCategoryTaxonomyKey] || "bg-slate-400";

        return `
            <div class="space-y-1.5">
                <div class="flex items-center justify-between text-xs font-semibold">
                    <span class="text-slate-700 flex items-center gap-2">
                        <span class="h-2 w-2 rounded-full ${visualBarColorThemeTailwindClassStringToken}"></span>
                        ${currentCategoryTaxonomyKey} (${categoryFilteredRecordsSubsetCollection.length} Items)
                    </span>
                    <span class="text-slate-900 font-bold">${segmentPercentageShareIntegerOutputVal}% <span class="text-slate-400 font-normal text-[10px]">(₹${categoryCombinedFinancialValuationSum.toLocaleString('en-IN', {maximumFractionDigits: 0})})</span></span>
                </div>
                <div class="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div class="${visualBarColorThemeTailwindClassStringToken} h-full transition-all duration-500" style="width: ${segmentPercentageShareIntegerOutputVal}%"></div>
                </div>
            </div>
        `;
    }).join('');
}