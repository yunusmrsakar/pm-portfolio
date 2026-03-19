// simulations.js - The Animated High-Fidelity Process Engine

// ==========================================
// SIMULATION TRANSLATIONS (simT)
// ==========================================
const simT = {
  en: {
    // ATM Strategy
    atm_scan_title: 'Istanbul — Q3 2019 Scan',
    atm_our_atms: 'Our ATMs',
    atm_shared_zone: 'Shared Zone',
    atm_high_overlap: '⚠ HIGH OVERLAP ZONE',
    atm_district: 'Downtown — Center',
    atm_3banks: '3 banks · 500m radius',
    atm_opportunity: '💡 Shared ATM opportunity detected',
    atm_our_label: 'Our ATMs',
    atm_rival_label: 'Rival ATM (overlap)',
    atm_zone_label: 'High-density shared zone',
    atm_table_title: 'Partnership Opportunity — Cost/Benefit Analysis',
    atm_col_zone: 'Zone', atm_col_bank: 'Candidate Bank', atm_col_overlap: 'Overlap', atm_col_maint: 'Maint. Cost', atm_col_save: 'Potential Saving', atm_col_rec: 'Recommendation',
    atm_row1: ['Downtown', 'Bank X', '92%', '€18,400/y', '€9,200', '✅ Partnership'],
    atm_row2: ['Midtown', 'Bank Y', '78%', '€22,100/y', '€8,800', '✅ Partnership'],
    atm_row3: ['Uptown', 'Bank Z', '61%', '€15,600/y', '€4,200', '⚠️ Evaluate'],
    atm_strategy_title: 'Strategy Recommendation — Shared ATM Agreements',
    atm_exec_summary: 'Executive Summary',
    atm_exec_text: 'Through Q3 geographic analysis of 4,250 ATMs in Istanbul, 38 high-overlap zones were identified where three or more banks operate ATMs within 500m radius. It is recommended to establish ATM-sharing agreements with Bank X and Bank Y through pilot partnership programs.',
    atm_impacts: ['Total annual maintenance saving', 'Reduction in ATM operation cost', 'Coverage increase with fewer ATMs'],
    atm_impact_vals: ['€18M+', '-22%', '+15%'],
    atm_next_label: 'Next Steps',
    atm_next_items: ['Initiate pilot agreement with Bank X (Downtown)', 'Negotiate agreement terms with Bank Y (Midtown)', 'Technical integration study: shared card reader protocol', 'Q4 rollout plan: 12 pilot ATM locations'],

    // Payroll Getgo
    payroll_engine_label: 'PAYROLL PROMO ALGO',
    payroll_engine_sub: 'Corporate Payroll Proposal Engine — v2.4',
    payroll_step1_title: 'Step 1 / 3 — Company Profile Input',
    payroll_company_label: 'Company Name',
    payroll_company_val: 'Global Tech Inc.',
    payroll_sector_label: 'Sector',
    payroll_sector_val: 'Manufacturing',
    payroll_emp_label: 'Employee Count',
    payroll_emp_val: '2,850 employees',
    payroll_salary_label: 'Average Salary',
    payroll_salary_val: '€42,000 / month',
    payroll_bank_label: 'Current Payroll Bank',
    payroll_bank_val: 'Bank X (competitor)',
    payroll_deposit_label: 'Warehousesit Turnover',
    payroll_deposit_val: '€126M / year',
    payroll_vol_label: 'Estimated Warehousesit Volume',
    payroll_vol_val: '€38M (avg balance)',
    payroll_segment_label: 'Preliminary Assessment',
    payroll_segment_val: 'KURUMSAL A+ SEGMENT',
    payroll_priority_label: 'Priority',
    payroll_priority_val: '🔥 High',
    payroll_return_label: 'Estimated Annual Return',
    payroll_return_val: '€2.1M',
    payroll_btn: 'Run Algorithm →',

    payroll_step2_title: 'Step 2 / 3 — Algorithm Breakdown',
    payroll_algo_label: 'Scoring Algorithm — Parameter Analysis',
    payroll_params: ['Employee Count', 'Warehousesit Turnover', 'Salary Mass', 'Sector Risk', 'Competition', 'Cross-sell Potential'],
    payroll_band_label: 'Promotion Band',
    payroll_band_val: 'BAND A — Premium',
    payroll_score_label: 'Algorithm Score',

    payroll_step3_title: 'Step 3 / 3 — Optimized Offer',
    payroll_doc_title: 'CORPORATE PAYROLL PROPOSAL',
    payroll_doc_sub: 'Global Tech Inc. — Prepared: March 2024',
    payroll_offer_label: 'Promotion Offer',
    payroll_per_person: 'Per Person',
    payroll_total: 'Total',
    payroll_schedule_label: 'Payment Schedule',
    payroll_schedule_val: 'Paid in first payroll month',
    payroll_duration_label: 'Contract Duration',
    payroll_duration_val: '12 months',
    payroll_bank_return_label: 'Estimated Bank Return (Annual)',
    payroll_bank_return_val: '€2.1M',
    payroll_kpis: ['Win Probability', 'Payback Period', 'NPS Segment', 'Auto Renewal'],
    payroll_kpi_vals: ['87%', '8 months', 'Premium', '✓ Eligible'],

    // WMS Web
    wms_web_title: 'WMS Panel',
    wms_tab_orders: '🛒 Orders',
    wms_tab_couriers: '🚴 Couriers',
    wms_tab_count: '📋 Count',
    wms_tab_expiry: '⚠ Expiry',
    wms_live: '● LIVE',
    wms_warehouse: 'Warehouse: Midtown-1',
    wms_pending: 'PENDING',
    wms_processing: 'PROCESSING',
    wms_delivered: 'OUT FOR DEL.',
    wms_problem: '⚠ PROBLEM',
    wms_avg_prep: 'AVG. PREP TIME',
    wms_col_order: 'ORDER NO', wms_col_customer: 'CUSTOMER', wms_col_items: 'ITEMS', wms_col_time: 'ACTIVE TIME', wms_col_picker: 'PICKER', wms_col_status: 'STATUS', wms_col_priority: 'PRIORITY',
    wms_problem_badge: '❌ Problem',
    wms_picking_badge: '🔄 Picking',
    wms_missing_badge: '⚠ Missing',
    wms_onway_badge: '🚴 On Way',
    wms_waiting_badge: '📋 Waiting',
    wms_urgent: 'URGENT',
    wms_normal: 'Normal',
    wms_courier_map_title: 'Courier Location Tracking',
    wms_courier_map_sub: 'Live · Updated every 30s',
    wms_count_title: 'Active Counting Tasks',
    wms_count_col_sku: 'SKU', wms_count_col_product: 'PRODUCT', wms_count_col_status: 'STATUS', wms_count_col_system: 'SYSTEM', wms_count_col_physical: 'PHYSICAL', wms_count_col_diff: 'DIFF', wms_count_col_staff: 'STAFF',
    wms_expiry_title: '⚠ Expiry Date Geterts',
    wms_expiry_critical: '12 products critical',
    wms_expiry_scan: 'Automatic scan: ran at 22:15',
    wms_expiry_tab1: '● Expired (12)', wms_expiry_tab2: '● Expiring this week (27)', wms_expiry_tab3: '● Normal',
    wms_expiry_col_sku: 'SKU', wms_expiry_col_name: 'PRODUCT', wms_expiry_col_qty: 'QTY', wms_expiry_col_loc: 'LOCATION', wms_expiry_col_lot: 'LOT NO', wms_expiry_col_date: 'EXPIRY', wms_expiry_col_action: 'ACTION',
    wms_dispose_btn: '🗑 Dispose',
    wms_expiry_footer: '🔴 12 products past expiry — Disposal approval required',
    wms_expiry_loss: 'Estimated loss',
    wms_expiry_approve_btn: '📋 Submit for Approval',

    // WMS Mobile
    mob_terminal: '📱 DEPOT TERMINAL',
    mob_title: 'Select Task',
    mob_task1_title: 'Order Picking', mob_task1_sub: '3 active orders pending',
    mob_task2_title: 'Stock Count', mob_task2_sub: '2 count tasks',
    mob_task3_title: 'Waste Sorting', mob_task3_sub: '12 expired products',
    mob_task4_title: 'Goods Receipt', mob_task4_sub: '1 truck waiting',
    mob_task5_title: 'Missing Item Report', mob_task5_sub: 'Quick report',

    mob_pick_header: '📦 Order Picking',
    mob_pick_scanning: 'Scanning Barcode...',
    mob_pick_camera: 'Camera active · Aisle A-04',
    mob_pick_scan_btn: 'SCAN',
    mob_pick_next: 'Next Item',
    mob_pick_aisle: 'Aisle A-04-07',
    mob_pick_collected: '✓ Collected',
    mob_pick_unavailable: '✗ Not found',
    mob_pick_progress: 'Progress',
    mob_pick_items: '3/7 items',

    mob_count_header: '🔢 Stock Count',
    mob_count_location: 'Location: B-01-04 · Yogurt shelf',
    mob_count_lot: 'Lot',
    mob_count_expiry: 'Expiry',
    mob_count_shelf: 'Shelf',
    mob_count_system: 'SYSTEM',
    mob_count_physical: 'PHYSICAL',
    mob_count_record: 'record',
    mob_count_manual: 'manual count',
    mob_count_diff: '⚠️ Difference: −3 units detected → Notify manager',
    mob_count_save: '✓ Save Count',

    mob_waste_header: '🗑️ Waste Sorting',
    mob_waste_sub: 'Expired product disposal',
    mob_waste_list_title: '📋 To Dispose (12/12)',
    mob_waste_approved: 'APPROVED',
    mob_waste_dispose_btn: '🗑 Dispose',
    mob_waste_cancel: 'Cancel',
    mob_waste_location: 'Disposal location:',
    mob_waste_zone: 'Z-00 (Waste Zone)',
    mob_waste_complete: 'Complete',

    mob_receipt_header: '🚛 Goods Receipt',
    mob_receipt_active: 'ACTIVE',
    mob_receipt_supplier: 'Supplier',
    mob_receipt_expected: 'Expected',
    mob_receipt_list_title: '📝 Receipt List',
    mob_receipt_placed: 'placed on shelf',
    mob_receipt_accept: '✓ Accept',
    mob_receipt_reject: '✗ Reject',
    mob_receipt_damaged: 'Damaged packaging check',
    mob_receipt_confirm: 'Confirm Waybill & Close',

    mob_missing_header: '⚠️ Missing Item Report',
    mob_missing_item_title: 'Missing Item',
    mob_missing_sku: 'SKU',
    mob_missing_order_qty: 'Order quantity',
    mob_missing_shelf: 'Shelf',
    mob_missing_stock: 'Stock',
    mob_missing_reason_title: '📋 Select Reason',
    mob_missing_reason1: '✓ Out of Stock',
    mob_missing_reason2: 'Damaged Item',
    mob_missing_reason3: 'Expired',
    mob_missing_alt_title: '🔄 Getternative Suggestion',
    mob_missing_alt_stock: 'stock',
    mob_missing_same_price: 'same price',
    mob_missing_substitute_btn: '↔ Suggest Substitute',
    mob_missing_cancel: 'Cancel',
    mob_missing_notify_btn: '📤 Notify Customer & Manager',

    // ATM Step 2 — Overlap Table
    atm_table_desc: '38 shared locations · 4 banks compared',
    atm_table_subtitle: '(Istanbul districts overview)',
    atm_th_region: 'Region',
    atm_th_our: 'Our ATM',
    atm_th_score: 'Overlap Score',
    atm_th_strategy: 'Strategy',
    atm_region_1: 'Downtown',
    atm_region_2: 'Midtown',
    atm_region_3: 'Uptown',
    atm_region_4: 'Riverside',
    atm_high: '🔴 High',
    atm_med: '🟡 Med',
    atm_strat_1: 'Shared ATM → Bank X',
    atm_strat_2: 'Shared ATM → Bank Y',
    atm_strat_3: 'Wait & See',
    atm_strat_4: 'Shared ATM → Bank Z',
    atm_table_summary: 'Result: 2 high priority partnership regions, est. 18% transaction volume increase',
    atm_table_action: 'Defining strategy →',

    // ATM Step 3 — Strategy Doc
    atm_doc_date: 'Last update: Q3 2019',
    atm_doc_title: 'ATM Partnership Strategy Report',
    atm_doc_subtitle: 'Strategic Planning Dept · Yapı Kredi Bank',
    atm_exec_title: 'EXECUTIVE SUMMARY',
    atm_terms_title: 'PARTNERSHIP TERMS (Draft)',
    atm_terms_1: '📍 <strong>Location:</strong> Downtown Central (3 points), Midtown (4 points)',
    atm_terms_2: '💰 <strong>Cost sharing:</strong> 50/50 maintenance + electricity',
    atm_terms_3: '🔄 <strong>Tx Fee:</strong> Free to our customers, rival customer €3.50',
    atm_terms_4: '📅 <strong>Duration:</strong> 3-year pilot, 2-year optional extension',
    atm_kpi_title: 'Expected Outcomes',
    atm_kpi_1: 'TX INCREASE',
    atm_kpi_2: 'COST SAVINGS',
    atm_kpi_3: 'COVERAGE EXPANSION',
    atm_sign_title: 'APPROVAL STATUS',
    atm_sign_1: 'Strategic Planning',
    atm_sign_2: 'Legal Dept (draft)',
    atm_sign_3: 'HQ Approval',

    // Expat App
    expat_welcome: 'Welcome to Germany',
    expat_greeting: 'Hello, Yunus!',
    expat_cat_doctor: 'Find Doctors',
    expat_cat_restaurant: 'Restaurants',
    expat_cat_school: 'Schools',
    expat_cat_events: 'Events',
    expat_cat_101: 'Germany 101',
    expat_list_title: 'Nearby Doctors',
    expat_dr_name: 'Dr. Ahmet Yılmaz',
    expat_dr_spec: 'General Practitioner',
    expat_dr_reviews: '120 reviews',
    expat_dr_quote: '"Speaks Turkish, very helpful for expats!"',
    expat_btn_directions: 'Get Directions',

    // NaviPro App
    nav_title: 'NaviPro',
    nav_step1: 'Vehicle Profile',
    nav_type: 'Vehicle Type',
    nav_truck: 'Heavy Truck',
    nav_dims: 'Dimensions',
    nav_height: 'Height: 4.0m',
    nav_weight: 'Weight: 18t',
    nav_step2: 'Route Preferences',
    nav_toll_budget: 'Max Toll Budget',
    nav_calc_btn: 'Calculate Route',
    nav_calculating: 'Finding Optimal Route...',
    nav_result_title: 'Optimal Route Found',
    nav_toll_cost: 'Toll Cost: €12.50',
  },
  tr: {
    // ATM Strategy
    atm_scan_title: 'İstanbul Region — Q3 2019 Scan',
    atm_our_atms: 'Our ATM\'ler',
    atm_shared_zone: 'Ortaklaşa Bölge',
    atm_high_overlap: '⚠ YÜKSEK ÇAKIŞMA BÖLGE',
    atm_district: 'Downtown — Central',
    atm_3banks: '3 banka · 500m yarıçap',
    atm_opportunity: '💡 Ortak ATM fırsatı tespit edildi',
    atm_our_label: 'Kendi ATM\'lerimiz',
    atm_rival_label: 'Rival ATM (çakışma)',
    atm_zone_label: 'Ortaklaşa yoğun bölge',
    atm_table_title: 'Partnership Fırsatı — Cost/Fayda Analizi',
    atm_col_zone: 'Bölge', atm_col_bank: 'Aday Banka', atm_col_overlap: 'Çakışma', atm_col_maint: 'Bakım Costi', atm_col_save: 'Potansiyel Saving', atm_col_rec: 'Suggestion',
    atm_row1: ['Downtown', 'X Bank', '%92', '€18.400/year', '€9.200', '✅ Partnership'],
    atm_row2: ['Midtown', 'Y Bank', '%78', '€22.100/year', '€8.800', '✅ Partnership'],
    atm_row3: ['Uptown', 'Z Bank', '%61', '€15.600/year', '€4.200', '⚠️ Evaluate'],
    atm_strategy_title: 'Strategy Suggestion — Ortak ATM Anlaşmaları',
    atm_exec_summary: 'Executive Summary',
    atm_exec_text: 'İstanbul\'daki 4.250 ATM\'nin Q3 coğrafi analizi sonucunda 3 veya daha fazla bankanın 500m yarıçapında ATM işlettiği 38 yüksek çakışma bölgesi tespit edildi. X Bank ve Y Bank ile pilot ortaklık programları çerçevesinde ATM paylaşım agreements kurulması önerilmektedir.',
    atm_impacts: ['Annual maintenance cost savings', 'ATM reduction in operation costs', 'With fewer ATMs coverage increase'],
    atm_impact_vals: ['€18M+', '-%22', '+%15'],
    atm_next_label: 'Next Steps',
    atm_next_items: ['X Bank ile pilot agreement initiation (Downtown)', 'Y Bank ile agreement termsnın negotiatesi (Midtown)', 'Teknik integration study: ortak kart okuyucu protocol', 'Q4 Rollout plan: 12 pilot ATM location'],

    // Payroll Getgo
    payroll_engine_label: 'PAYROLL PROMO ALGO',
    payroll_engine_sub: 'Corporate Salary Proposal Engine — v2.4',
    payroll_step1_title: 'Step 1 / 3 — Company Profile Input',
    payroll_company_label: 'Company Name',
    payroll_company_val: 'Global Tech Inc.',
    payroll_sector_label: 'Sector',
    payroll_sector_val: 'Manufacturing / Manufacturing',
    payroll_emp_label: 'Employee Count',
    payroll_emp_val: '2.850 people',
    payroll_salary_label: 'Ortalama Salary',
    payroll_salary_val: '€42.000 / month',
    payroll_bank_label: 'Mevcut Salary Bank',
    payroll_bank_val: 'X Bank (rakip)',
    payroll_deposit_label: 'Deposit Turnoversu',
    payroll_deposit_val: '€126M / year',
    payroll_vol_label: 'Estimated Deposit Volume',
    payroll_vol_val: '€38M (ort. balance)',
    payroll_segment_label: 'Ön Evaluation',
    payroll_segment_val: 'KURUMSAL A+ SEGMENT',
    payroll_priority_label: 'Priority',
    payroll_priority_val: '🔥 High',
    payroll_return_label: 'Estimated Annual Return',
    payroll_return_val: '€2.1M',
    payroll_btn: 'Algorithmayı Çalıştır →',

    payroll_step2_title: 'Step 2 / 3 — Algorithma Breakdown\'u',
    payroll_algo_label: 'Puanlama Algorithması — Parametre Analizi',
    payroll_params: ['Employee Count', 'Deposit Turnoversu', 'Salary Kütlesi', 'Sector Riski', 'Rekabet', 'Çapraz Satış Potansiyeli'],
    payroll_band_label: 'Promosyon Bandı',
    payroll_band_val: 'BANT A — Premium',
    payroll_score_label: 'Algorithma Skoru',

    payroll_step3_title: 'Step 3 / 3 — Optimize Edilmiş Teklif',
    payroll_doc_title: 'KURUMSAL MAAŞ ÖDEME TEKLİFİ',
    payroll_doc_sub: 'Global Tech Inc. — Prepared: March 2024',
    payroll_offer_label: 'Promosyon Teklifi',
    payroll_per_person: 'Kişi Başı',
    payroll_total: 'Toplam',
    payroll_schedule_label: 'Ödeme Takvimi',
    payroll_schedule_val: 'İlk maaş monthında ödenir',
    payroll_duration_label: 'Sözleşme Durationsi',
    payroll_duration_val: '12 month',
    payroll_bank_return_label: 'Estimated Banka Returnsi (Annual)',
    payroll_bank_return_val: '€2.1M',
    payroll_kpis: ['Kazanma Olasılığı (algo skoru)', 'Back Ödeme Durationsi', 'NPS Segmenti', 'Otomatik Yenileme'],
    payroll_kpi_vals: ['%87', '8 month', 'Premium', '✓ Uygun'],

    // WMS Web
    wms_web_title: 'WMS Panel',
    wms_tab_orders: '🛒 Orders',
    wms_tab_couriers: '🚴 Couriers',
    wms_tab_count: '📋 Count',
    wms_tab_expiry: '⚠ SKT',
    wms_live: '● LIVE',
    wms_warehouse: 'Warehouse: Midtown-1',
    wms_pending: 'PENDING',
    wms_processing: 'PROCESSING',
    wms_delivered: 'ON WAY',
    wms_problem: '⚠ PROBLEM',
    wms_avg_prep: 'ORT. PREP',
    wms_col_order: 'SİPARİŞ NO', wms_col_customer: 'CUSTOMER', wms_col_items: 'PRODUCTS', wms_col_time: 'AKTİF SÜRE', wms_col_picker: 'PİCKER', wms_col_status: 'STATUS', wms_col_priority: 'PRIORITY',
    wms_problem_badge: '❌ Problem',
    wms_picking_badge: '🔄 Picking',
    wms_missing_badge: '⚠ Missing Product',
    wms_onway_badge: '🚴 On Way',
    wms_waiting_badge: '📋 Waiting',
    wms_urgent: 'URGENT',
    wms_normal: 'Normal',
    wms_courier_map_title: 'Kurye Konum Takibi',
    wms_courier_map_sub: 'Canlı · 30sn\'de bir güncellenir',
    wms_count_title: 'Aktif Count Görevleri',
    wms_count_col_sku: 'SKU', wms_count_col_product: 'ÜRÜN', wms_count_col_status: 'STATUS', wms_count_col_system: 'SYSTEM', wms_count_col_physical: 'PHYSICAL', wms_count_col_diff: 'FARK', wms_count_col_staff: 'PERSONEL',
    wms_expiry_title: '⚠ Son Kullanma Tarihi Uyarıları',
    wms_expiry_critical: '12 ürün kritik',
    wms_expiry_scan: 'Otomatik tarama: 22:15\'te çalıştı',
    wms_expiry_tab1: '● Geçmiş (12)', wms_expiry_tab2: '● Bu hafta biter (27)', wms_expiry_tab3: '● Normal',
    wms_expiry_col_sku: 'SKU', wms_expiry_col_name: 'ÜRÜN ADI', wms_expiry_col_qty: 'MİKTAR', wms_expiry_col_loc: 'LOKASYON', wms_expiry_col_lot: 'LOT NO', wms_expiry_col_date: 'SKT', wms_expiry_col_action: 'İŞLEM',
    wms_dispose_btn: '🗑 Dispose',
    wms_expiry_footer: '🔴 12 ürün SKT geçmiş — Dispose onayı gerekiyor',
    wms_expiry_loss: 'Estimated kayıp',
    wms_expiry_approve_btn: '📋 Doneını Onaya Gönder',

    // WMS Mobile
    mob_terminal: '📱 DEPOT TERMINAL',
    mob_title: 'Görev Seç',
    mob_task1_title: 'Sipariş Toplama', mob_task1_sub: '3 aktif sipariş bekliyor',
    mob_task2_title: 'Stock Countı', mob_task2_sub: '2 sayım görevi',
    mob_task3_title: 'Atığa Monthırma', mob_task3_sub: '12 SKT geçmiş ürün',
    mob_task4_title: 'Product Receipt', mob_task4_sub: '1 TIR bekleniyor',
    mob_task5_title: 'Missing Product Bildirimi', mob_task5_sub: 'Hızlı bildirim',

    mob_pick_header: '📦 Sipariş Toplama',
    mob_pick_scanning: 'Barkod Taranıyor...',
    mob_pick_camera: 'Kamera aktif · A-04 rafı',
    mob_pick_scan_btn: 'TARA',
    mob_pick_next: 'Sıradaki Product',
    mob_pick_aisle: 'A-04-07 rafı',
    mob_pick_collected: '✓ Toplandı',
    mob_pick_unavailable: '✗ Yok',
    mob_pick_progress: 'Progress',
    mob_pick_items: '3/7 ürün',

    mob_count_header: '🔢 Stock Countı',
    mob_count_location: 'Lokasyon: B-01-04 · Yogurt rafı',
    mob_count_lot: 'Lot',
    mob_count_expiry: 'SKT',
    mob_count_shelf: 'Raf',
    mob_count_system: 'SYSTEM',
    mob_count_physical: 'PHYSICAL',
    mob_count_record: 'adet (kayıt)',
    mob_count_manual: 'elle sayım',
    mob_count_diff: '⚠️ Difference: −3 adet tespit edildi → Executiveye bildir',
    mob_count_save: '✓ Countı Kaydet',

    mob_waste_header: '🗑️ Atığa Monthırma',
    mob_waste_sub: 'Expired product disposal',
    mob_waste_list_title: '📋 Dispose Edilecek (12/12)',
    mob_waste_approved: 'ONAYLANDI',
    mob_waste_dispose_btn: '🗑 Dispose Et',
    mob_waste_cancel: 'Cancel',
    mob_waste_location: 'Dispose lokasyonu:',
    mob_waste_zone: 'Z-00 (Atık Zone)',
    mob_waste_complete: 'Donela',

    mob_receipt_header: '🚛 Product Receipt',
    mob_receipt_active: 'AKTİF',
    mob_receipt_supplier: 'Supplier',
    mob_receipt_expected: 'Beklenen',
    mob_receipt_list_title: '📝 Receipt Listesi',
    mob_receipt_placed: 'rafına yerleştirildi',
    mob_receipt_accept: '✓ Receipt Et',
    mob_receipt_reject: '✗ Ret Et',
    mob_receipt_damaged: 'Hasarlı ambalaj kontrolü',
    mob_receipt_confirm: 'Waybillyi Onayla & Close',

    mob_missing_header: '⚠️ Missing Product Bildirimi',
    mob_missing_item_title: 'Missing Product',
    mob_missing_sku: 'SKU',
    mob_missing_order_qty: 'Sipariş miktarı',
    mob_missing_shelf: 'Raf',
    mob_missing_stock: 'Stock',
    mob_missing_reason_title: '📋 Neden Seçici',
    mob_missing_reason1: '✓ Stock Tükendi',
    mob_missing_reason2: 'Hasarlı Product',
    mob_missing_reason3: 'SKT Geçmiş',
    mob_missing_alt_title: '🔄 Getternatif Suggestion',
    mob_missing_alt_stock: 'adet',
    mob_missing_same_price: 'aynı fiyat',
    mob_missing_substitute_btn: '↔ İkame Öner',
    mob_missing_cancel: 'Cancel',
    mob_missing_notify_btn: '📤 Customerye & Executiveye Bildir',

    // ATM Step 2 — Overlap Table
    atm_table_desc: '38 ortak konum · 4 banka karşılaştırması',
    atm_table_subtitle: '(İstanbul ilçeleri bazında)',
    atm_th_region: 'Bölge',
    atm_th_our: 'Our ATM',
    atm_th_score: 'Çakışma Skoru',
    atm_th_strategy: 'Strategy',
    atm_region_1: 'Downtown',
    atm_region_2: 'Midtown',
    atm_region_3: 'Uptown',
    atm_region_4: 'Riverside',
    atm_high: '🔴 High',
    atm_med: '🟡 Orta',
    atm_strat_1: 'Ortak ATM → Banka X',
    atm_strat_2: 'Ortak ATM → Banka Y',
    atm_strat_3: 'İzle / Bekle',
    atm_strat_4: 'Ortak ATM → Banka Z',
    atm_table_summary: 'Sonuç: 2 yüksek öncelikli ortaklık bölgesi, tahmini %18 işlem artışı potansiyeli',
    atm_table_action: 'Strategy belirleniyor →',

    // ATM Step 3 — Strategy Doc
    atm_doc_date: 'Son güncelleme: Q3 2019',
    atm_doc_title: 'ATM Partnership Strategy Report',
    atm_doc_subtitle: 'Strategyk Planlama Uniti · Yapı Kredi Bank',
    atm_exec_title: 'YÖNETİCİ ÖZETİ',
    atm_terms_title: 'ORTAKLIK KOŞULLARı (Draft)',
    atm_terms_1: '📍 <strong>Lokasyon:</strong> Downtown Central (3 nokta), Midtown Moda (4 nokta)',
    atm_terms_2: '💰 <strong>Cost paylaşımı:</strong> %50/50 bakım + elektrik giderleri',
    atm_terms_3: '🔄 <strong>Action ücreti:</strong> Kendi müşterimize free, rakip müşteri €3.50',
    atm_terms_4: '📅 <strong>Duration:</strong> 3 yearlık pilot, 2 year opsiyonlu uzatma',
    atm_kpi_title: 'Beklenen Outcomes',
    atm_kpi_1: 'İŞLEM INCREASE',
    atm_kpi_2: 'MALİYET TASARRUFU',
    atm_kpi_3: 'KAPSAMA EXPANSION',
    atm_sign_title: 'ONAY STATUS',
    atm_sign_1: 'Strategyk Planlama',
    atm_sign_2: 'Legal Uniti (taslak)',
    atm_sign_3: 'Genel Directorate onayı',

    // Expat App
    expat_welcome: 'Getmanya\'ya Welcome',
    expat_greeting: 'Hello, Yunus!',
    expat_cat_doctor: 'Doktor Find',
    expat_cat_restaurant: 'Restoranlar',
    expat_cat_school: 'Schools',
    expat_cat_events: 'Events',
    expat_cat_101: 'Getmanya 101',
    expat_list_title: 'Nearby Doktorlar',
    expat_dr_name: 'Dr. Ahmet Yılmaz',
    expat_dr_spec: 'Pratisyen Hekim',
    expat_dr_reviews: '120 review',
    expat_dr_quote: '"Türkçe biliyor, expatlar için çok yardımcı!"',
    expat_btn_directions: 'Directions Get',

    // NaviPro App
    nav_title: 'NaviPro',
    nav_step1: 'Araç Profili',
    nav_type: 'Araç Tipi',
    nav_truck: 'Ağır Vasıta',
    nav_dims: 'Boyutlar',
    nav_height: 'Highlik: 4.0m',
    nav_weight: 'Weight: 18t',
    nav_step2: 'Route Tercihleri',
    nav_toll_budget: 'Maksimum Geçiş Fee',
    nav_calc_btn: 'Route Calculate',
    nav_calculating: 'Optimum Route Findunuyor...',
    nav_result_title: 'Optimum Route Findundu',
    nav_toll_cost: 'Geçiş Fee: €12.50',
  },
  de: {
    // ATM Strategy
    atm_scan_title: 'Istanbul — Q3 2019 Scan',
    atm_our_atms: 'Unsere ATMs',
    atm_shared_zone: 'Gemeinsame Zone',
    atm_high_overlap: '⚠ HOHE ÜBERSCHNEIDUNGSZONE',
    atm_district: 'Downtown — Zentrum',
    atm_3banks: '3 Banken · 500m Radius',
    atm_opportunity: '💡 Gemeinsamer ATM-Opportunität erkannt',
    atm_our_label: 'Unsere ATMs',
    atm_rival_label: 'Konkurrenz-ATM (Überschneidung)',
    atm_zone_label: 'Hochdichte geteilte Zone',
    atm_table_title: 'Partnerschafts-Opportunität — Kosten/Nutzen-Analyse',
    atm_col_zone: 'Zone', atm_col_bank: 'Kandidatenbank', atm_col_overlap: 'Überschneidung', atm_col_maint: 'Wartungskosten', atm_col_save: 'Potenzielles Ersparnis', atm_col_rec: 'Empfehlung',
    atm_row1: ['Downtown', 'Bank X', '92%', '€18.400/J.', '€9.200', '✅ Partnerschaft'],
    atm_row2: ['Midtown', 'Bank Y', '78%', '€22.100/J.', '€8.800', '✅ Partnerschaft'],
    atm_row3: ['Uptown', 'Bank Z', '61%', '€15.600/J.', '€4.200', '⚠️ Bewerten'],
    atm_strategy_title: 'Strategieempfehlung — Gemeinsame ATM-Vereinbarungen',
    atm_exec_summary: 'Zusammenfassung',
    atm_exec_text: 'Die geografische Analyse von 4.250 ATMs in Istanbul im Q3 identifizierte 38 Hochüberschneidungszonen, in denen drei oder mehr Banken ATMs innerhalb eines 500m-Radius betreiben. Es wird empfohlen, ATM-Sharing-Vereinbarungen mit Bank X und Bank Y durch Pilotpartnerprogramme zu schließen.',
    atm_impacts: ['Jährliche Wartungseinsparungen', 'Reduzierung der ATM-Betriebskosten', 'Abdeckungssteigerung mit weniger ATMs'],
    atm_impact_vals: ['€18M+', '-22%', '+15%'],
    atm_next_label: 'Nächste Schritte',
    atm_next_items: ['Pilotvereinbarung mit Bank X initiieren (Downtown)', 'Vereinbarungsbedingungen mit Bank Y verhandeln (Midtown)', 'Technische Integrationsstudie: gemeinsames Kartenleserprotokoll', 'Q4-Rollout-Plan: 12 Pilot-ATM-Standorte'],

    // Payroll
    payroll_engine_label: 'PAYROLL PROMO ALGO',
    payroll_engine_sub: 'Unternehmens-Gehaltsabrechnungs-Engine — v2.4',
    payroll_step1_title: 'Schritt 1 / 3 — Unternehmensprofil',
    payroll_company_label: 'Unternehmensname',
    payroll_company_val: 'Global Tech Inc.',
    payroll_sector_label: 'Branche',
    payroll_sector_val: 'Fertigung',
    payroll_emp_label: 'Mitarbeiterzahl',
    payroll_emp_val: '2.850 Mitarbeiter',
    payroll_salary_label: 'Durchschnittsgehalt',
    payroll_salary_val: '€42.000 / Monat',
    payroll_bank_label: 'Aktuelle Gehaltsbank',
    payroll_bank_val: 'Bank X (Konkurrenz)',
    payroll_deposit_label: 'Einlagenumsatz',
    payroll_deposit_val: '€126M / Jahr',
    payroll_vol_label: 'Geschätztes Einlagenvolumen',
    payroll_vol_val: '€38M (Durchschn.)',
    payroll_segment_label: 'Vorläufige Bewertung',
    payroll_segment_val: 'UNTERNEHMENS A+ SEGMENT',
    payroll_priority_label: 'Priorität',
    payroll_priority_val: '🔥 Hoch',
    payroll_return_label: 'Geschätzter Jahresertrag',
    payroll_return_val: '€2.1M',
    payroll_btn: 'Algorithmus ausführen →',

    payroll_step2_title: 'Schritt 2 / 3 — Algorithmus-Analyse',
    payroll_algo_label: 'Bewertungsalgorithmus — Parameteranalyse',
    payroll_params: ['Mitarbeiterzahl', 'Einlagenumsatz', 'Lohnmasse', 'Branchenrisiko', 'Wettbewerb', 'Cross-Sell-Potenzial'],
    payroll_band_label: 'Prämienband',
    payroll_band_val: 'BAND A — Premium',
    payroll_score_label: 'Algorithmus-Score',

    payroll_step3_title: 'Schritt 3 / 3 — Optimiertes Angebot',
    payroll_doc_title: 'UNTERNEHMENS-GEHALTSABRECHNUNGSANGEBOT',
    payroll_doc_sub: 'Global Tech Inc. — Erstellt: März 2024',
    payroll_offer_label: 'Prämienangebot',
    payroll_per_person: 'Pro Person',
    payroll_total: 'Gesamt',
    payroll_schedule_label: 'Zahlungsplan',
    payroll_schedule_val: 'Im ersten Gehaltsmonat gezahlt',
    payroll_duration_label: 'Vertragslaufzeit',
    payroll_duration_val: '12 Monate',
    payroll_bank_return_label: 'Geschätzter Bankertrag (Jährlich)',
    payroll_bank_return_val: '€2.1M',
    payroll_kpis: ['Gewinnwahrscheinlichkeit', 'Amortisationszeit', 'NPS-Segment', 'Auto-Verlängerung'],
    payroll_kpi_vals: ['87%', '8 Monate', 'Premium', '✓ Berechtigt'],

    // WMS Web
    wms_web_title: 'WMS Panel',
    wms_tab_orders: '🛒 Bestellungen',
    wms_tab_couriers: '🚴 Kuriere',
    wms_tab_count: '📋 Inventur',
    wms_tab_expiry: '⚠ MHD',
    wms_live: '● LIVE',
    wms_warehouse: 'Lager: Midtown-1',
    wms_pending: 'AUSSTEHEND',
    wms_processing: 'IN BEARBEITUNG',
    wms_delivered: 'IN LIEFERUNG',
    wms_problem: '⚠ PROBLEM',
    wms_avg_prep: 'ø VORBEREITUNGSZEIT',
    wms_col_order: 'BESTELLNR.', wms_col_customer: 'KUNDE', wms_col_items: 'ARTIKEL', wms_col_time: 'AKTIVE ZEIT', wms_col_picker: 'PICKER', wms_col_status: 'STATUS', wms_col_priority: 'PRIORITÄT',
    wms_problem_badge: '❌ Problem',
    wms_picking_badge: '🔄 Wird gesammelt',
    wms_missing_badge: '⚠ Fehlend',
    wms_onway_badge: '🚴 Unterwegs',
    wms_waiting_badge: '📋 Wartend',
    wms_urgent: 'DRINGEND',
    wms_normal: 'Normal',
    wms_courier_map_title: 'Kurier-Standortverfolgung',
    wms_courier_map_sub: 'Live · Alle 30s aktualisiert',
    wms_count_title: 'Aktive Inventuraufgaben',
    wms_count_col_sku: 'SKU', wms_count_col_product: 'PRODUKT', wms_count_col_status: 'STATUS', wms_count_col_system: 'SYSTEM', wms_count_col_physical: 'PHYSISCH', wms_count_col_diff: 'DIFF.', wms_count_col_staff: 'PERSONAL',
    wms_expiry_title: '⚠ Mindesthaltbarkeitsdatum-Warnungen',
    wms_expiry_critical: '12 kritische Produkte',
    wms_expiry_scan: 'Automatischer Scan: um 22:15 Uhr',
    wms_expiry_tab1: '● Abgelaufen (12)', wms_expiry_tab2: '● Läuft diese Woche ab (27)', wms_expiry_tab3: '● Normal',
    wms_expiry_col_sku: 'SKU', wms_expiry_col_name: 'PRODUKT', wms_expiry_col_qty: 'MENGE', wms_expiry_col_loc: 'STANDORT', wms_expiry_col_lot: 'LOT-NR.', wms_expiry_col_date: 'MHD', wms_expiry_col_action: 'AKTION',
    wms_dispose_btn: '🗑 Entsorgen',
    wms_expiry_footer: '🔴 12 Produkte abgelaufen — Entsorgungsgenehmigung erforderlich',
    wms_expiry_loss: 'Geschätzter Verlust',
    wms_expiry_approve_btn: '📋 Zur Genehmigung senden',

    // WMS Mobile
    mob_terminal: '📱 LAGER-TERMINAL',
    mob_title: 'Aufgabe auswählen',
    mob_task1_title: 'Kommissionierung', mob_task1_sub: '3 aktive Bestellungen',
    mob_task2_title: 'Inventur', mob_task2_sub: '2 Inventuraufgaben',
    mob_task3_title: 'Entsorgung', mob_task3_sub: '12 abgelaufene Produkte',
    mob_task4_title: 'Wareneingang', mob_task4_sub: '1 LKW wartet',
    mob_task5_title: 'Fehlmeldung', mob_task5_sub: 'Schnellmeldung',

    mob_pick_header: '📦 Kommissionierung',
    mob_pick_scanning: 'Barcode wird gescannt...',
    mob_pick_camera: 'Kamera aktiv · Gang A-04',
    mob_pick_scan_btn: 'SCANNEN',
    mob_pick_next: 'Nächster Artikel',
    mob_pick_aisle: 'Gang A-04-07',
    mob_pick_collected: '✓ Entnommen',
    mob_pick_unavailable: '✗ Nicht vorhanden',
    mob_pick_progress: 'Fortschritt',
    mob_pick_items: '3/7 Artikel',

    mob_count_header: '🔢 Inventur',
    mob_count_location: 'Standort: B-01-04 · Joghurtregal',
    mob_count_lot: 'Lot',
    mob_count_expiry: 'MHD',
    mob_count_shelf: 'Regal',
    mob_count_system: 'SYSTEM',
    mob_count_physical: 'PHYSISCH',
    mob_count_record: 'Stk. (Aufzeichnung)',
    mob_count_manual: 'manuelle Zählung',
    mob_count_diff: '⚠️ Differenz: −3 Einheiten → Manager benachrichtigen',
    mob_count_save: '✓ Inventur speichern',

    mob_waste_header: '🗑️ Entsorgung',
    mob_waste_sub: 'Entsorgung abgelaufener Produkte',
    mob_waste_list_title: '📋 Zu entsorgen (12/12)',
    mob_waste_approved: 'GENEHMIGT',
    mob_waste_dispose_btn: '🗑 Entsorgen',
    mob_waste_cancel: 'Abbrechen',
    mob_waste_location: 'Entsorgungsstandort:',
    mob_waste_zone: 'Z-00 (Abfallbereich)',
    mob_waste_complete: 'Abschließen',

    mob_receipt_header: '🚛 Wareneingang',
    mob_receipt_active: 'AKTIV',
    mob_receipt_supplier: 'Lieferant',
    mob_receipt_expected: 'Erwartet',
    mob_receipt_list_title: '📝 Empfangsliste',
    mob_receipt_placed: 'ins Regal gelegt',
    mob_receipt_accept: '✓ Annehmen',
    mob_receipt_reject: '✗ Ablehnen',
    mob_receipt_damaged: 'Beschädigte Verpackung prüfen',
    mob_receipt_confirm: 'Lieferschein bestätigen & schließen',

    mob_missing_header: '⚠️ Fehlmeldung',
    mob_missing_item_title: 'Fehlender Artikel',
    mob_missing_sku: 'SKU',
    mob_missing_order_qty: 'Bestellmenge',
    mob_missing_shelf: 'Regal',
    mob_missing_stock: 'Bestand',
    mob_missing_reason_title: '📋 Grund auswählen',
    mob_missing_reason1: '✓ Ausverkauft',
    mob_missing_reason2: 'Beschädigter Artikel',
    mob_missing_reason3: 'Abgelaufen',
    mob_missing_alt_title: '🔄 Getternative Empfehlung',
    mob_missing_alt_stock: 'Stk.',
    mob_missing_same_price: 'gleicher Preis',
    mob_missing_substitute_btn: '↔ Ersatz vorschlagen',
    mob_missing_cancel: 'Abbrechen',
    mob_missing_notify_btn: '📤 Kunden & Manager benachrichtigen',

    // ATM Step 2 — Overlap Table
    atm_table_desc: '38 gemeinsame Standorte · 4 Banken im Vergleich',
    atm_table_subtitle: '(Istanbul Bezirksübersicht)',
    atm_th_region: 'Region',
    atm_th_our: 'Unsere ATM',
    atm_th_score: 'Überschneidungs-Score',
    atm_th_strategy: 'Strategie',
    atm_region_1: 'Downtown',
    atm_region_2: 'Midtown',
    atm_region_3: 'Uptown',
    atm_region_4: 'Riverside',
    atm_high: '🔴 Hoch',
    atm_med: '🟡 Mittel',
    atm_strat_1: 'Gemeinsamer ATM → Bank X',
    atm_strat_2: 'Gemeinsamer ATM → Bank Y',
    atm_strat_3: 'Abwarten',
    atm_strat_4: 'Gemeinsamer ATM → Bank Z',
    atm_table_summary: 'Ergebnis: 2 Regionen mit hoher Priorität, geschätzte 18%ige Steigerung des Transaktionsvolumens',
    atm_table_action: 'Strategie definieren →',

    // ATM Step 3 — Strategy Doc
    atm_doc_date: 'Letztes Update: Q3 2019',
    atm_doc_title: 'ATM Partnerschaftsstrategiebericht',
    atm_doc_subtitle: 'Strategische Planungsabt. · Yapı Kredi Bank',
    atm_exec_title: 'ZUSAMMENFASSUNG',
    atm_terms_title: 'PARTNERSCHAFTSBEDINGUNGEN (Entwurf)',
    atm_terms_1: '📍 <strong>Standort:</strong> Downtown Central (3 Punkte), Midtown Moda (4 Punkte)',
    atm_terms_2: '💰 <strong>Kostenteilung:</strong> 50/50 Wartung + Strom',
    atm_terms_3: '🔄 <strong>Gebühr:</strong> Gratis für Eigene, Konkurrenzkunde €3.50',
    atm_terms_4: '📅 <strong>Dauer:</strong> 3-jähriger Pilot, 2-jährige Verlängerungsoption',
    atm_kpi_title: 'Erwartete Ergebnisse',
    atm_kpi_1: 'TX-STEIGERUNG',
    atm_kpi_2: 'KOSTENEINSPARUNG',
    atm_kpi_3: 'ABDECKUNGSERWEITERUNG',
    atm_sign_title: 'GENEHMIGUNGSSTATUS',
    atm_sign_1: 'Strategische Planung',
    atm_sign_2: 'Rechtsabteilung (Entwurf)',
    atm_sign_3: 'HQ-Genehmigung',

    // Expat App
    expat_welcome: 'Willkommen in Deutschland',
    expat_greeting: 'Hallo, Yunus!',
    expat_cat_doctor: 'Ärzte finden',
    expat_cat_restaurant: 'Restaurants',
    expat_cat_school: 'Schulen',
    expat_cat_events: 'Veranstaltungen',
    expat_cat_101: 'Deutschland 101',
    expat_list_title: 'Ärzte in der Nähe',
    expat_dr_name: 'Dr. Ahmet Yılmaz',
    expat_dr_spec: 'Allgemeinmediziner',
    expat_dr_reviews: '120 Bewertungen',
    expat_dr_quote: '"Spricht Türkisch, sehr hilfsbereit!"',
    expat_btn_directions: 'Route berechnen',

    // NaviPro App
    nav_title: 'NaviPro',
    nav_step1: 'Fahrzeugprofil',
    nav_type: 'Fahrzeugtyp',
    nav_truck: 'LKW',
    nav_dims: 'Abmessungen',
    nav_height: 'Höhe: 4.0m',
    nav_weight: 'Gewicht: 18t',
    nav_step2: 'Routeneinstellungen',
    nav_toll_budget: 'Max. Mautbudget',
    nav_calc_btn: 'Route berechnen',
    nav_calculating: 'Optimale Route berechnen...',
    nav_result_title: 'Optimale Route gefunden',
    nav_toll_cost: 'Mautkosten: €12.50',
  }
};

// Apply simulation translations to data-sim-i18n elements
function applySimTranslations(lang) {
  const t = simT[lang] || simT['en'];
  document.querySelectorAll('[data-sim-i18n]').forEach(el => {
    const key = el.getAttribute('data-sim-i18n');
    if (t[key] !== undefined) {
      const attr = el.getAttribute('data-sim-attr');
      if (attr) {
        el.setAttribute(attr, t[key]);
      } else {
        el.textContent = t[key];
      }
    }
  });
  // Also handle data-sim-i18n-html (for innerHTML)
  document.querySelectorAll('[data-sim-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-sim-i18n-html');
    if (t[key] !== undefined) el.innerHTML = t[key];
  });
}

// ==========================================
// SIMULATION DATA
// ==========================================
const simData = {
  // ==========================================
  // YAPI KREDI (Banking)
  // ==========================================
  'proj-yk-data': {
    device: 'desktop',
    brandColor: '#0054a6',
    html: `
      <div class="sim-app-layout" style="background:#0f172a; padding:40px; display:flex; align-items:center; justify-content:center; perspective:1000px; overflow:hidden;">
        
        <!-- STEP 1: SQL EXTRACTION (0s - 3s) -->
        <div class="sim-glass-panel anim-fade-out-step" style="position:absolute; width:80%; max-width:600px; background:#1e293b; border-color:#334155; box-shadow:0 20px 40px rgba(0,0,0,0.5);">
           <div style="background:#0f172a; padding:12px 16px; border-bottom:1px solid #334155; display:flex; gap:8px;">
             <div style="width:12px; height:12px; border-radius:50%; background:#ef4444;"></div>
             <div style="width:12px; height:12px; border-radius:50%; background:#f59e0b;"></div>
             <div style="width:12px; height:12px; border-radius:50%; background:#10b981;"></div>
             <div style="margin-left:16px; font-size:12px; color:#cbd5e1; font-family:monospace;">query_extractor.sql</div>
           </div>
           <div style="padding:24px; font-family:monospace; font-size:14px; color:#e2e8f0; line-height:1.6;">
              <span style="color:#c678dd;">SELECT</span> customer_id, <span style="color:#61afef;">SUM</span>(amount) as total_spend<br/>
              <span style="color:#c678dd;">FROM</span> core_transactions<br/>
              <span style="color:#c678dd;">WHERE</span> date >= <span style="color:#98c379;">'2024-01-01'</span><br/>
              <span style="color:#c678dd;">GROUP BY</span> customer_id<br/>
              <span style="color:#c678dd;">HAVING</span> total_spend > <span style="color:#d19a66;">10000</span>;
              <div style="margin-top:16px;">
                <span style="color:#56b6c2;">&gt;</span> <span class="anim-typing" style="display:inline-block; color:#abb2bf;">Executing query...</span>
              </div>
              <div class="anim-fade-in delay-5" style="margin-top:16px; color:#10b981; font-weight:bold;">
                ✓ Query Successful: 1.2M rows extracted.
              </div>
           </div>
        </div>

        <!-- STEP 2: EXCEL ANALYSIS (3s - 6s) -->
        <div class="sim-glass-panel anim-slide-up-step2 anim-fade-out-step2" style="position:absolute; width:90%; max-width:700px; background:#f8fafc; border-color:#10b981; box-shadow:0 0 40px rgba(16,185,129,0.2);">
           <div style="background:#10b981; color:#fff; padding:12px 20px; font-weight:bold; display:flex; align-items:center; gap:12px;">
             <div style="background:#fff; color:#10b981; padding:2px 6px; border-radius:4px; font-size:14px; font-weight:900;">X</div> Customer_Analysis_Q3.xlsx
           </div>
           
           <div style="padding:24px; display:flex; gap:24px;">
             <!-- Data Table -->
             <div style="flex:1;">
               <div style="display:grid; grid-template-columns:1fr 1fr; border-bottom:2px solid #cbd5e1; padding-bottom:8px; margin-bottom:12px; font-weight:bold; color:#475569; font-size:13px;">
                 <span>Segment</span><span>Revenue Share</span>
               </div>
               <div style="display:grid; grid-template-columns:1fr 1fr; padding:8px 0; border-bottom:1px solid #e2e8f0; color:#0f172a; font-size:13px;"><span>VIP</span><span>45%</span></div>
               <div style="display:grid; grid-template-columns:1fr 1fr; padding:8px 0; border-bottom:1px solid #e2e8f0; color:#0f172a; font-size:13px;"><span>Standard</span><span>30%</span></div>
               <div style="display:grid; grid-template-columns:1fr 1fr; padding:8px 0; border-bottom:1px solid #e2e8f0; color:#0f172a; font-size:13px;"><span>Churn Risk</span><span>25%</span></div>
             </div>
             
             <!-- Animated Chart -->
             <div style="width:200px; display:flex; flex-direction:column; align-items:center; justify-content:center; background:#f1f5f9; border-radius:12px; padding:20px;">
               <div class="sim-pie-chart"></div>
               <div style="margin-top:16px; font-size:12px; font-weight:bold; color:#64748b; text-align:center;">Pivot Processing...</div>
             </div>
           </div>
        </div>

        <!-- STEP 3: POWERPOINT SLIDE (6s - 9s) -->
        <div class="sim-glass-panel anim-scale-in-step3" style="position:absolute; width:95%; max-width:800px; height:450px; background:#fff; border-color:#ea4335; box-shadow:0 0 50px rgba(234,67,53,0.3); display:flex; flex-direction:column;">
            <div style="background:#ea4335; color:#fff; padding:12px 20px; font-weight:bold; display:flex; align-items:center; gap:12px;">
             <div style="background:#fff; color:#ea4335; padding:2px 6px; border-radius:4px; font-size:14px; font-weight:900;">P</div> Q3_Executive_Summary.pptx
           </div>
           
           <div style="flex:1; padding:40px 60px; background:#f8fafc; display:flex; flex-direction:column; justify-content:center; align-items:center; text-align:center; position:relative;">
              <h1 class="anim-slide-element" style="color:#0f172a; font-size:36px; margin:0 0 16px;">Q3 Customer Revenue Breakdown</h1>
              <p class="anim-slide-element" style="color:#64748b; font-size:18px; margin:0 0 40px; animation-delay:7.2s;">VIP segment drives 45% of total volume based on latest core transaction extraction.</p>
              
              <div class="anim-slide-element" style="display:flex; justify-content:center; gap:40px; animation-delay:7.4s;">
                 <!-- Final Presentation Pie Chart -->
                 <div style="width:160px; height:160px; border-radius:50%; background:conic-gradient(#10b981 0% 45%, #3b82f6 45% 75%, #f59e0b 75% 100%); box-shadow:0 10px 25px rgba(0,0,0,0.1);"></div>
                 <div style="display:flex; flex-direction:column; justify-content:center; gap:16px; text-align:left;">
                    <div style="display:flex; align-items:center; gap:12px;"><div style="width:16px; height:16px; background:#10b981; border-radius:4px;"></div><span style="font-weight:bold; color:#0f172a;">VIP (45%)</span></div>
                    <div style="display:flex; align-items:center; gap:12px;"><div style="width:16px; height:16px; background:#3b82f6; border-radius:4px;"></div><span style="font-weight:bold; color:#0f172a;">Standard (30%)</span></div>
                    <div style="display:flex; align-items:center; gap:12px;"><div style="width:16px; height:16px; background:#f59e0b; border-radius:4px;"></div><span style="font-weight:bold; color:#0f172a;">Churn Risk (25%)</span></div>
                 </div>
              </div>
           </div>
        </div>

      </div>
    `
  },
  'proj-yk-atm': {
    device: 'desktop',
    brandColor: '#0054a6',
    html: `
      <div class="sim-app-layout" style="background:#0f172a; padding:40px; display:flex; align-items:center; justify-content:center; overflow:hidden; position:relative;">

        <!-- STEP 1: MAP - Shared ATM Locations (0s - 3.5s) -->
        <div class="sim-glass-panel anim-fade-out-step" style="position:absolute; width:92%; max-width:820px; background:#0f172a; border-color:#1e3a5f; box-shadow:0 24px 48px rgba(0,0,0,0.6);">
          <!-- Map header bar -->
          <div style="background:#1e293b; padding:10px 16px; border-bottom:1px solid #334155; display:flex; align-items:center; justify-content:space-between;">
            <div style="display:flex; align-items:center; gap:10px;">
              <div style="background:#0054a6; color:#fff; font-size:11px; font-weight:700; padding:3px 8px; border-radius:4px;">ATM GEO ANALYSIS</div>
              <span style="color:#94a3b8; font-size:12px;" data-sim-i18n="atm_scan_title">İstanbul Region — Q3 2019 Scan</span>
            </div>
            <div style="display:flex; gap:16px; font-size:11px; color:#64748b;">
              <span>🏦 <span data-sim-i18n="atm_our_atms">Our ATM'ler</span>: <strong style="color:#3b82f6;">142</strong></span>
              <span>🔁 <span data-sim-i18n="atm_shared_zone">Shared Zone</span>: <strong style="color:#f59e0b;">38</strong></span>
            </div>
          </div>

          <!-- Map canvas -->
          <div style="height:340px; background:linear-gradient(135deg,#0a1628 0%,#0e1f3d 100%); position:relative; overflow:hidden;">
            <!-- Grid lines -->
            <svg style="position:absolute; width:100%; height:100%; opacity:0.15;" xmlns="http://www.w3.org/2000/svg">
              <defs><pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M 40 0 L 0 0 0 40" fill="none" stroke="#3b82f6" stroke-width="0.5"/></pattern></defs>
              <rect width="100%" height="100%" fill="url(#grid)"/>
              <!-- Major roads -->
              <line x1="0" y1="170" x2="820" y2="155" stroke="#1e40af" stroke-width="2" opacity="0.4"/>
              <line x1="0" y1="230" x2="820" y2="210" stroke="#1e40af" stroke-width="1.5" opacity="0.3"/>
              <line x1="200" y1="0" x2="220" y2="340" stroke="#1e40af" stroke-width="1.5" opacity="0.3"/>
              <line x1="480" y1="0" x2="500" y2="340" stroke="#1e40af" stroke-width="2" opacity="0.4"/>
            </svg>

            <!-- Heat zones (shared areas) - pulsing -->
            <div style="position:absolute; top:28%; left:22%; width:110px; height:90px; background:radial-gradient(circle, rgba(245,158,11,0.55) 0%, transparent 70%); border-radius:50%; animation:atmPulse 2s ease-in-out infinite;"></div>
            <div style="position:absolute; top:45%; left:52%; width:130px; height:110px; background:radial-gradient(circle, rgba(245,158,11,0.6) 0%, transparent 70%); border-radius:50%; animation:atmPulse 2.4s ease-in-out infinite 0.3s;"></div>
            <div style="position:absolute; top:15%; left:65%; width:90px; height:75px; background:radial-gradient(circle, rgba(239,68,68,0.5) 0%, transparent 70%); border-radius:50%; animation:atmPulse 1.8s ease-in-out infinite 0.6s;"></div>
            <div style="position:absolute; top:60%; left:30%; width:80px; height:70px; background:radial-gradient(circle, rgba(245,158,11,0.4) 0%, transparent 70%); border-radius:50%; animation:atmPulse 2.2s ease-in-out infinite 0.9s;"></div>
            <div style="position:absolute; top:55%; left:75%; width:70px; height:65px; background:radial-gradient(circle, rgba(245,158,11,0.45) 0%, transparent 70%); border-radius:50%; animation:atmPulse 2s ease-in-out infinite 1.2s;"></div>

            <!-- Our ATM dots (blue) -->
            <div style="position:absolute; top:30%; left:18%; width:10px; height:10px; background:#3b82f6; border-radius:50%; box-shadow:0 0 8px #3b82f6;"></div>
            <div style="position:absolute; top:35%; left:24%; width:10px; height:10px; background:#3b82f6; border-radius:50%; box-shadow:0 0 8px #3b82f6;"></div>
            <div style="position:absolute; top:25%; left:32%; width:8px; height:8px; background:#3b82f6; border-radius:50%; box-shadow:0 0 6px #3b82f6;"></div>
            <div style="position:absolute; top:50%; left:48%; width:10px; height:10px; background:#3b82f6; border-radius:50%; box-shadow:0 0 8px #3b82f6;"></div>
            <div style="position:absolute; top:55%; left:56%; width:10px; height:10px; background:#3b82f6; border-radius:50%; box-shadow:0 0 8px #3b82f6;"></div>
            <div style="position:absolute; top:42%; left:68%; width:8px; height:8px; background:#3b82f6; border-radius:50%; box-shadow:0 0 6px #3b82f6;"></div>
            <div style="position:absolute; top:20%; left:70%; width:10px; height:10px; background:#3b82f6; border-radius:50%; box-shadow:0 0 8px #3b82f6;"></div>
            <div style="position:absolute; top:64%; left:78%; width:8px; height:8px; background:#3b82f6; border-radius:50%; box-shadow:0 0 6px #3b82f6;"></div>
            <div style="position:absolute; top:70%; left:28%; width:8px; height:8px; background:#3b82f6; border-radius:50%; box-shadow:0 0 6px #3b82f6;"></div>

            <!-- Rival ATM dots (red/orange) at overlap zones -->
            <div class="anim-fade-in delay-1" style="position:absolute; top:27%; left:25%; width:9px; height:9px; background:#f59e0b; border-radius:50%; box-shadow:0 0 8px #f59e0b; border:2px solid #fff;"></div>
            <div class="anim-fade-in delay-1" style="position:absolute; top:33%; left:21%; width:9px; height:9px; background:#f59e0b; border-radius:50%; box-shadow:0 0 8px #f59e0b; border:2px solid #fff;"></div>
            <div class="anim-fade-in delay-2" style="position:absolute; top:48%; left:55%; width:9px; height:9px; background:#f59e0b; border-radius:50%; box-shadow:0 0 8px #f59e0b; border:2px solid #fff;"></div>
            <div class="anim-fade-in delay-2" style="position:absolute; top:58%; left:52%; width:9px; height:9px; background:#ef4444; border-radius:50%; box-shadow:0 0 8px #ef4444; border:2px solid #fff;"></div>
            <div class="anim-fade-in delay-1" style="position:absolute; top:17%; left:67%; width:9px; height:9px; background:#f59e0b; border-radius:50%; box-shadow:0 0 8px #f59e0b; border:2px solid #fff;"></div>
            <div class="anim-fade-in delay-2" style="position:absolute; top:62%; left:76%; width:9px; height:9px; background:#f59e0b; border-radius:50%; box-shadow:0 0 8px #f59e0b; border:2px solid #fff;"></div>

            <!-- Tooltip popup -->
            <div class="sim-glass-panel anim-drop-down delay-3" style="position:absolute; top:12px; right:12px; width:210px; padding:14px; border-left:4px solid #f59e0b; background:rgba(15,23,42,0.95);">
              <div style="font-size:11px; color:#f59e0b; font-weight:700; margin-bottom:6px;" data-sim-i18n="atm_high_overlap">⚠ YÜKSEK ÇAKIŞMA BÖLGE</div>
              <div style="font-size:13px; font-weight:600; color:#f1f5f9; margin-bottom:4px;" data-sim-i18n="atm_district">Downtown — Central</div>
              <div style="font-size:12px; color:#94a3b8;" data-sim-i18n="atm_3banks">3 banka · 500m yarıçap</div>
              <div style="font-size:12px; color:#34d399; margin-top:6px;" data-sim-i18n="atm_opportunity">💡 Ortak ATM fırsatı tespit edildi</div>
            </div>

            <!-- District labels -->
            <div style="position:absolute; top:8%; left:16%; font-size:10px; color:#475569; font-weight:600; letter-spacing:1px;">BAĞCILAR</div>
            <div style="position:absolute; top:38%; left:45%; font-size:10px; color:#475569; font-weight:600; letter-spacing:1px;">KADIKÖY</div>
            <div style="position:absolute; top:8%; left:62%; font-size:10px; color:#475569; font-weight:600; letter-spacing:1px;">ŞĐŞLĐ</div>
            <div style="position:absolute; top:58%; left:24%; font-size:10px; color:#475569; font-weight:600; letter-spacing:1px;">BAKIRKÖY</div>
          </div>

          <!-- Legend -->
          <div style="padding:10px 16px; display:flex; gap:24px; background:#0f172a; border-top:1px solid #1e293b;">
            <div style="display:flex; align-items:center; gap:6px; font-size:11px; color:#94a3b8;">
              <div style="width:10px; height:10px; background:#3b82f6; border-radius:50%; box-shadow:0 0 6px #3b82f6;"></div> <span data-sim-i18n="atm_our_label">Kendi ATM'lerimiz</span>
            </div>
            <div style="display:flex; align-items:center; gap:6px; font-size:11px; color:#94a3b8;">
              <div style="width:10px; height:10px; background:#f59e0b; border-radius:50%; box-shadow:0 0 6px #f59e0b; border:2px solid #fff;"></div> <span data-sim-i18n="atm_rival_label">Rival ATM (çakışma)</span>
            </div>
            <div style="display:flex; align-items:center; gap:6px; font-size:11px; color:#94a3b8;">
              <div style="width:20px; height:10px; background:rgba(245,158,11,0.4); border-radius:4px;"></div> <span data-sim-i18n="atm_zone_label">Ortaklaşa yoğun bölge</span>
            </div>
          </div>
        </div>

        <!-- STEP 2: OVERLAP ANALYSIS TABLE (3.5s - 7s) -->
        <div class="sim-glass-panel anim-slide-up-step2 anim-fade-out-step2" style="position:absolute; width:92%; max-width:820px; background:#f8fafc; border-color:#0054a6; box-shadow:0 0 50px rgba(0,84,166,0.25);">
          <div style="background:#0054a6; color:#fff; padding:12px 20px; display:flex; align-items:center; justify-content:space-between;">
            <div style="display:flex; align-items:center; gap:12px;">
              <div style="background:#fff; color:#0054a6; padding:2px 8px; border-radius:4px; font-size:13px; font-weight:900;">X</div>
              <span style="font-weight:600;">ATM_Overlap_Analysis_Q3_2019.xlsx</span>
            </div>
            <span style="font-size:12px; opacity:0.8;"><span data-sim-i18n="atm_table_desc"><span data-sim-i18n="atm_table_desc">38 ortak konum · 4 banka karşılaştırması</span></span></span>
          </div>

          <div style="padding:20px 24px;">
            <!-- Section title -->
            <div style="font-size:13px; font-weight:700; color:#0f172a; margin-bottom:12px; display:flex; align-items:center; gap:8px;">
              📊 <span data-sim-i18n="atm_table_title"><span data-sim-i18n="atm_table_title">Rival Banka / Bölge Çakışma Matrisi</span></span>
              <span style="font-size:11px; color:#64748b; font-weight:400;"><span data-sim-i18n="atm_table_subtitle"><span data-sim-i18n="atm_table_subtitle">(İstanbul ilçeleri bazında)</span></span></span>
            </div>

            <!-- Table -->
            <div style="overflow:auto;">
              <table style="width:100%; border-collapse:collapse; font-size:12px;">
                <thead>
                  <tr style="background:#e2e8f0; color:#475569; font-weight:700;">
                    <th style="padding:8px 12px; text-align:left; border:1px solid #cbd5e1;" data-sim-i18n="atm_th_region">Bölge</th>
                    <th style="padding:8px 12px; text-align:center; border:1px solid #cbd5e1;" data-sim-i18n="atm_th_our">Our ATM</th>
                    <th style="padding:8px 12px; text-align:center; border:1px solid #cbd5e1; color:#dc2626;">Banka X</th>
                    <th style="padding:8px 12px; text-align:center; border:1px solid #cbd5e1; color:#7c3aed;">Banka Y</th>
                    <th style="padding:8px 12px; text-align:center; border:1px solid #cbd5e1; color:#d97706;">Banka Z</th>
                    <th style="padding:8px 12px; text-align:center; border:1px solid #cbd5e1;" data-sim-i18n="atm_th_score">Çakışma Skoru</th>
                    <th style="padding:8px 12px; text-align:center; border:1px solid #cbd5e1;" data-sim-i18n="atm_th_strategy">Strategy</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="anim-fade-in" style="background:#fff;">
                    <td style="padding:8px 12px; border:1px solid #e2e8f0; font-weight:600; color:#0f172a;" data-sim-i18n="atm_region_1">Downtown</td>
                    <td style="padding:8px 12px; border:1px solid #e2e8f0; text-align:center; color:#3b82f6; font-weight:700;">8</td>
                    <td style="padding:8px 12px; border:1px solid #e2e8f0; text-align:center; color:#dc2626; font-weight:600;">6</td>
                    <td style="padding:8px 12px; border:1px solid #e2e8f0; text-align:center; color:#7c3aed; font-weight:600;">4</td>
                    <td style="padding:8px 12px; border:1px solid #e2e8f0; text-align:center; color:#d97706; font-weight:600;">3</td>
                    <td style="padding:8px 12px; border:1px solid #e2e8f0; text-align:center;"><span style="background:#fee2e2; color:#dc2626; padding:2px 8px; border-radius:12px; font-weight:700;" data-sim-i18n="atm_high" data-sim-i18n="atm_high">🔴 High</span></td>
                    <td style="padding:8px 12px; border:1px solid #e2e8f0; text-align:center; font-size:11px; color:#059669; font-weight:600;"><span data-sim-i18n="atm_strat_1"><span data-sim-i18n="atm_strat_1">Ortak ATM → Banka X</span></span></td>
                  </tr>
                  <tr class="anim-fade-in delay-1" style="background:#f8fafc;">
                    <td style="padding:8px 12px; border:1px solid #e2e8f0; font-weight:600; color:#0f172a;" data-sim-i18n="atm_region_2">Midtown</td>
                    <td style="padding:8px 12px; border:1px solid #e2e8f0; text-align:center; color:#3b82f6; font-weight:700;">12</td>
                    <td style="padding:8px 12px; border:1px solid #e2e8f0; text-align:center; color:#dc2626; font-weight:600;">5</td>
                    <td style="padding:8px 12px; border:1px solid #e2e8f0; text-align:center; color:#7c3aed; font-weight:600;">7</td>
                    <td style="padding:8px 12px; border:1px solid #e2e8f0; text-align:center; color:#d97706; font-weight:600;">4</td>
                    <td style="padding:8px 12px; border:1px solid #e2e8f0; text-align:center;"><span style="background:#fee2e2; color:#dc2626; padding:2px 8px; border-radius:12px; font-weight:700;" data-sim-i18n="atm_high">🔴 High</span></td>
                    <td style="padding:8px 12px; border:1px solid #e2e8f0; text-align:center; font-size:11px; color:#059669; font-weight:600;"><span data-sim-i18n="atm_strat_2"><span data-sim-i18n="atm_strat_2">Ortak ATM → Banka Y</span></span></td>
                  </tr>
                  <tr class="anim-fade-in delay-2" style="background:#fff;">
                    <td style="padding:8px 12px; border:1px solid #e2e8f0; font-weight:600; color:#0f172a;" data-sim-i18n="atm_region_3">Uptown</td>
                    <td style="padding:8px 12px; border:1px solid #e2e8f0; text-align:center; color:#3b82f6; font-weight:700;">9</td>
                    <td style="padding:8px 12px; border:1px solid #e2e8f0; text-align:center; color:#dc2626; font-weight:600;">3</td>
                    <td style="padding:8px 12px; border:1px solid #e2e8f0; text-align:center; color:#7c3aed; font-weight:600;">5</td>
                    <td style="padding:8px 12px; border:1px solid #e2e8f0; text-align:center; color:#d97706; font-weight:600;">2</td>
                    <td style="padding:8px 12px; border:1px solid #e2e8f0; text-align:center;"><span style="background:#fef3c7; color:#d97706; padding:2px 8px; border-radius:12px; font-weight:700;" data-sim-i18n="atm_med" data-sim-i18n="atm_med">🟡 Orta</span></td>
                    <td style="padding:8px 12px; border:1px solid #e2e8f0; text-align:center; font-size:11px; color:#0054a6; font-weight:600;"><span data-sim-i18n="atm_strat_3"><span data-sim-i18n="atm_strat_3">İzle / Bekle</span></span></td>
                  </tr>
                  <tr class="anim-fade-in delay-3" style="background:#f8fafc;">
                    <td style="padding:8px 12px; border:1px solid #e2e8f0; font-weight:600; color:#0f172a;" data-sim-i18n="atm_region_4">Riverside</td>
                    <td style="padding:8px 12px; border:1px solid #e2e8f0; text-align:center; color:#3b82f6; font-weight:700;">7</td>
                    <td style="padding:8px 12px; border:1px solid #e2e8f0; text-align:center; color:#dc2626; font-weight:600;">2</td>
                    <td style="padding:8px 12px; border:1px solid #e2e8f0; text-align:center; color:#7c3aed; font-weight:600;">3</td>
                    <td style="padding:8px 12px; border:1px solid #e2e8f0; text-align:center; color:#d97706; font-weight:600;">5</td>
                    <td style="padding:8px 12px; border:1px solid #e2e8f0; text-align:center;"><span style="background:#fef3c7; color:#d97706; padding:2px 8px; border-radius:12px; font-weight:700;" data-sim-i18n="atm_med">🟡 Orta</span></td>
                    <td style="padding:8px 12px; border:1px solid #e2e8f0; text-align:center; font-size:11px; color:#059669; font-weight:600;"><span data-sim-i18n="atm_strat_4"><span data-sim-i18n="atm_strat_4">Ortak ATM → Banka Z</span></span></td>
                  </tr>
                </tbody>
              </table>
            </div>

            <!-- Summary bar -->
            <div class="anim-fade-in delay-4" style="margin-top:16px; background:#dbeafe; border:1px solid #93c5fd; border-radius:8px; padding:10px 16px; display:flex; justify-content:space-between; align-items:center;">
              <div style="font-size:12px; color:#1e40af; font-weight:600;">💡 <span data-sim-i18n="atm_table_summary">Sonuç: 2 yüksek öncelikli ortaklık bölgesi, tahmini %18 işlem artışı potansiyeli</span></div>
              <div style="font-size:11px; color:#3b82f6; font-weight:700;"><span data-sim-i18n="atm_table_action"><span data-sim-i18n="atm_table_action">Strategy belirleniyor →</span></span></div>
            </div>
          </div>
        </div>

        <!-- STEP 3: PARTNERSHIP STRATEGY DOCUMENT (7s - end) -->
        <div class="sim-glass-panel anim-scale-in-step3" style="position:absolute; width:92%; max-width:820px; min-height:380px; background:#fff; border-color:#0054a6; box-shadow:0 0 60px rgba(0,84,166,0.3); display:flex; flex-direction:column;">
          <!-- Word-like header -->
          <div style="background:#0054a6; color:#fff; padding:10px 20px; display:flex; align-items:center; gap:12px;">
            <div style="background:#fff; color:#0054a6; padding:1px 6px; border-radius:3px; font-size:13px; font-weight:900;">W</div>
            <span style="font-weight:600; font-size:14px;">ATM_Partnership_Strategy_Final.docx</span>
            <span style="margin-left:auto; font-size:11px; opacity:0.7;"><span data-sim-i18n="atm_doc_date"><span data-sim-i18n="atm_doc_date">Son güncelleme: Q3 2019</span></span></span>
          </div>

          <div style="padding:28px 40px; flex:1; display:flex; gap:32px;">
            <!-- Left: strategy doc -->
            <div style="flex:2;">
              <div class="anim-slide-element" style="font-size:20px; font-weight:800; color:#0f172a; margin-bottom:6px;"><span data-sim-i18n="atm_doc_title">ATM Partnership Strategy Report</span></div>
              <div class="anim-slide-element" style="font-size:12px; color:#64748b; margin-bottom:20px; font-style:italic; animation-delay:7.2s;"><span data-sim-i18n="atm_doc_subtitle">Strategyk Planlama Uniti · Yapı Kredi Bank</span></div>

              <div class="anim-slide-element" style="margin-bottom:16px; animation-delay:7.4s;">
                <div style="font-size:12px; font-weight:700; color:#0054a6; margin-bottom:6px; text-transform:uppercase; letter-spacing:0.5px;"><span data-sim-i18n="atm_exec_title">YÖNETİCİ ÖZETİ</span></div>
                <div style="font-size:12px; color:#475569; line-height:1.7;"><span data-sim-i18n-html="atm_exec_text">38 yüksek çakışma noktasındaki analiz sonucunda <strong>2 öncelikli ortaklık fırsatı</strong> tespit edilmiştir. Bölge A ve Bölge B'de Banka X ve Banka Y ile ortak ATM yerleşimi, tahminen <strong>%18 işlem artışı</strong> ve <strong>€2.4M yearlık maliyet tasarrufu</strong> sağlayacaktır.</span></div>
              </div>

              <div class="anim-slide-element" style="margin-bottom:14px; animation-delay:7.6s;">
                <div style="font-size:12px; font-weight:700; color:#0054a6; margin-bottom:8px; text-transform:uppercase; letter-spacing:0.5px;"><span data-sim-i18n="atm_terms_title">ORTAKLIK KOŞULLARı (Draft)</span></div>
                <div style="background:#f1f5f9; border-radius:6px; padding:12px 14px; font-size:12px; color:#334155; line-height:1.8;">
                  <div><span data-sim-i18n-html="atm_terms_1">📍 <strong>Location:</strong> Downtown Central (3 nokta), Midtown Moda (4 nokta)</span></div>
                  <div><span data-sim-i18n-html="atm_terms_2">💰 <strong>Cost paylaşımı:</strong> %50/50 bakım + elektrik giderleri</span></div>
                  <div><span data-sim-i18n-html="atm_terms_3">🔄 <strong>Action ücreti:</strong> Kendi müşterimize free, rakip müşteri €3.50</span></div>
                  <div><span data-sim-i18n-html="atm_terms_4">📅 <strong>Duration:</strong> 3 yearlık pilot, 2 year opsiyonlu uzatma</span></div>
                </div>
              </div>
            </div>

            <!-- Right: KPIs + Sign-off -->
            <div style="flex:1; display:flex; flex-direction:column; gap:12px;">
              <!-- KPI boxes -->
              <div class="anim-slide-element" style="animation-delay:7.4s;">
                <div style="font-size:11px; font-weight:700; color:#64748b; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:8px;"><span data-sim-i18n="atm_kpi_title">Beklenen Outcomes</span></div>
                <div style="display:flex; flex-direction:column; gap:8px;">
                  <div style="background:#dbeafe; border-radius:8px; padding:10px 14px;">
                    <div style="font-size:10px; color:#1e40af; font-weight:600;"><span data-sim-i18n="atm_kpi_1">İŞLEM INCREASE</span></div>
                    <div style="font-size:22px; font-weight:800; color:#0054a6;">+18%</div>
                  </div>
                  <div style="background:#dcfce7; border-radius:8px; padding:10px 14px;">
                    <div style="font-size:10px; color:#166534; font-weight:600;"><span data-sim-i18n="atm_kpi_2">MALİYET TASARRUFU</span></div>
                    <div style="font-size:22px; font-weight:800; color:#16a34a;">€2.4M</div>
                  </div>
                  <div style="background:#fef3c7; border-radius:8px; padding:10px 14px;">
                    <div style="font-size:10px; color:#92400e; font-weight:600;"><span data-sim-i18n="atm_kpi_3">KAPSAMA EXPANSION</span></div>
                    <div style="font-size:22px; font-weight:800; color:#d97706;">+7 pts</div>
                  </div>
                </div>
              </div>

              <!-- Sign-off chips -->
              <div class="anim-fade-in delay-5" style="margin-top:auto; padding-top:12px; border-top:1px dashed #e2e8f0;">
                <div style="font-size:10px; color:#94a3b8; margin-bottom:6px;"><span data-sim-i18n="atm_sign_title">ONAY STATUS</span></div>
                <div style="display:flex; flex-direction:column; gap:4px;">
                  <div style="display:flex; align-items:center; gap:6px; font-size:11px;"><span style="color:#10b981;">✓</span> <span style="color:#475569;" data-sim-i18n="atm_sign_1">Strategyk Planlama</span></div>
                  <div style="display:flex; align-items:center; gap:6px; font-size:11px;"><span style="color:#10b981;">✓</span> <span style="color:#475569;" data-sim-i18n="atm_sign_2">Legal Uniti (taslak)</span></div>
                  <div style="display:flex; align-items:center; gap:6px; font-size:11px;"><span style="color:#f59e0b;">⏳</span> <span style="color:#475569;" data-sim-i18n="atm_sign_3">Genel Directorate onayı</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <style>
          @keyframes atmPulse {
            0%, 100% { transform: scale(1); opacity: 0.7; }
            50% { transform: scale(1.15); opacity: 1; }
          }
        </style>
      </div>
    `
  },
  'proj-yk-payroll': {
    device: 'desktop',
    brandColor: '#0054a6',
    html: `
      <div class="sim-app-layout" style="background:#0f172a; padding:40px; display:flex; align-items:center; justify-content:center; overflow:hidden; position:relative;">

        <!-- STEP 1: COMPANY PROFILE INPUT (0s - 4s) -->
        <div class="sim-glass-panel anim-fade-out-step" style="position:absolute; width:92%; max-width:820px; background:#0f172a; border-color:#1e3a5f;">
          <!-- Header -->
          <div style="background:#1e293b; padding:10px 20px; border-bottom:1px solid #334155; display:flex; align-items:center; justify-content:space-between;">
            <div style="display:flex; align-items:center; gap:10px;">
              <div style="background:#0054a6; color:#fff; font-size:11px; font-weight:700; padding:3px 8px; border-radius:4px;">PAYROLL PROMO ALGO</div>
              <span style="color:#94a3b8; font-size:12px;">Corporate Salary Proposal Engine — v2.4</span>
            </div>
            <span style="font-size:11px; color:#475569;">Yeni Şirket Analizi</span>
          </div>

          <div style="padding:24px 28px; display:flex; gap:24px;">
            <!-- Left: Form fields -->
            <div style="flex:1.4;">
              <div style="font-size:13px; font-weight:600; color:#e2e8f0; margin-bottom:16px;">📋 Şirket Profili</div>

              <div style="display:grid; grid-template-columns:1fr 1fr; gap:14px;">
                <!-- Field 1 -->
                <div>
                  <div style="font-size:11px; color:#64748b; margin-bottom:5px; text-transform:uppercase; letter-spacing:0.5px;">Company Name</div>
                  <div style="background:rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.12); padding:9px 12px; border-radius:6px; font-size:13px; color:#e2e8f0;">Teknoloji A.Ş.</div>
                </div>
                <!-- Field 2 -->
                <div>
                  <div style="font-size:11px; color:#64748b; margin-bottom:5px; text-transform:uppercase; letter-spacing:0.5px;">Sector</div>
                  <div style="background:rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.12); padding:9px 12px; border-radius:6px; font-size:13px; color:#a78bfa;">Teknoloji / Yazılım</div>
                </div>
                <!-- Field 3 -->
                <div>
                  <div style="font-size:11px; color:#64748b; margin-bottom:5px; text-transform:uppercase; letter-spacing:0.5px;">Employee Count</div>
                  <div style="background:rgba(255,255,255,0.05); border:1px solid #3b82f6; padding:9px 12px; border-radius:6px; font-size:13px; color:#93c5fd; font-weight:700;">1.240 people</div>
                </div>
                <!-- Field 4 -->
                <div>
                  <div style="font-size:11px; color:#64748b; margin-bottom:5px; text-transform:uppercase; letter-spacing:0.5px;">Ort. Salary</div>
                  <div style="background:rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.12); padding:9px 12px; border-radius:6px; font-size:13px; color:#34d399; font-weight:700;">€52.000</div>
                </div>
                <!-- Field 5 -->
                <div>
                  <div style="font-size:11px; color:#64748b; margin-bottom:5px; text-transform:uppercase; letter-spacing:0.5px;">Monthlık Salary Kitlesi</div>
                  <div style="background:rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.12); padding:9px 12px; border-radius:6px; font-size:13px; color:#fbbf24; font-weight:700;">€64.5M</div>
                </div>
                <!-- Field 6 -->
                <div>
                  <div style="font-size:11px; color:#64748b; margin-bottom:5px; text-transform:uppercase; letter-spacing:0.5px;">Mevcut Banka</div>
                  <div style="background:rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.12); padding:9px 12px; border-radius:6px; font-size:13px; color:#94a3b8;">Rival Banka (sözleşme bitiş: Q2)</div>
                </div>
                <!-- Field 7 -->
                <div>
                  <div style="font-size:11px; color:#64748b; margin-bottom:5px; text-transform:uppercase; letter-spacing:0.5px;">Deposit Durma Oranı</div>
                  <div style="background:rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.12); padding:9px 12px; border-radius:6px; font-size:13px; color:#34d399;">High — %38 gece yatar</div>
                </div>
                <!-- Field 8 -->
                <div>
                  <div style="font-size:11px; color:#64748b; margin-bottom:5px; text-transform:uppercase; letter-spacing:0.5px;">Deposit Volume (tahmini)</div>
                  <div style="background:rgba(255,255,255,0.05); border:1px solid #10b981; padding:9px 12px; border-radius:6px; font-size:13px; color:#10b981; font-weight:700;">~€24.5M / month</div>
                </div>
              </div>
            </div>

            <!-- Right: Score preview + button -->
            <div style="flex:0.8; display:flex; flex-direction:column; justify-content:space-between;">
              <div>
                <div style="font-size:13px; font-weight:600; color:#e2e8f0; margin-bottom:14px;">🎯 Ön Evaluation</div>
                <div style="display:flex; flex-direction:column; gap:8px;">
                  <div style="display:flex; justify-content:space-between; align-items:center; font-size:12px;">
                    <span style="color:#94a3b8;">Segment</span>
                    <span style="background:#1d4ed8; color:#93c5fd; padding:2px 8px; border-radius:10px; font-size:11px; font-weight:600;">KURUMSAL A+</span>
                  </div>
                  <div style="display:flex; justify-content:space-between; align-items:center; font-size:12px;">
                    <span style="color:#94a3b8;">Priority</span>
                    <span style="background:#dc2626; color:#fca5a5; padding:2px 8px; border-radius:10px; font-size:11px; font-weight:600;">🔥 URGENT</span>
                  </div>
                  <div style="display:flex; justify-content:space-between; align-items:center; font-size:12px;">
                    <span style="color:#94a3b8;">Estimated Return</span>
                    <span style="color:#34d399; font-weight:700;">€2.8M / year</span>
                  </div>
                </div>

                <div style="margin-top:16px; background:rgba(59,130,246,0.1); border:1px solid rgba(59,130,246,0.3); border-radius:8px; padding:12px;">
                  <div style="font-size:11px; color:#93c5fd; font-weight:600; margin-bottom:6px;">📌 Notlar</div>
                  <div style="font-size:11px; color:#7dd3fc; line-height:1.6;">Mevcut sözleşme Q2'de bitiyor. Rival fiyatı henüz bilinmiyor. Hızlı aksiyon kritik.</div>
                </div>
              </div>

              <div class="anim-highlight delay-2" style="margin-top:20px; background:linear-gradient(135deg, #0054a6, #1d4ed8); color:#fff; padding:12px 20px; border-radius:8px; text-align:center; font-weight:700; font-size:13px; cursor:pointer; box-shadow:0 4px 15px rgba(0,84,166,0.4);">
                ⚡ Algorithmayı Çalıştır
              </div>
            </div>
          </div>
        </div>

        <!-- STEP 2: ALGORITHM BREAKDOWN (4s - 8s) -->
        <div class="sim-glass-panel anim-slide-up-step2 anim-fade-out-step2" style="position:absolute; width:92%; max-width:820px; background:#0f172a; border-color:#1d4ed8; box-shadow:0 0 50px rgba(29,78,216,0.3);">
          <div style="background:linear-gradient(90deg, #0054a6, #1d4ed8); color:#fff; padding:12px 20px; display:flex; align-items:center; gap:12px;">
            <div style="font-size:14px;">⚙</div>
            <span style="font-weight:700; font-size:13px;">Algorithma Calculateması — Teknoloji A.Ş.</span>
            <span style="margin-left:auto; font-size:11px; opacity:0.8;">6 parametre analiz ediliyor...</span>
          </div>

          <div style="padding:20px 24px;">
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:14px; margin-bottom:16px;">

              <!-- Param 1: Employee Count -->
              <div class="anim-fade-in" style="background:#0f2040; border:1px solid #1e3a5f; border-radius:8px; padding:14px;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                  <span style="font-size:12px; color:#94a3b8;">👥 Employee Count (1.240)</span>
                  <span style="font-size:13px; font-weight:700; color:#3b82f6;">+28 puan</span>
                </div>
                <div style="background:#1e293b; border-radius:4px; height:6px; overflow:hidden;">
                  <div style="height:100%; background:#3b82f6; width:85%; animation:barGrow 1.5s ease forwards;"></div>
                </div>
                <div style="font-size:10px; color:#475569; margin-top:5px;">1.000+ çalışan → "Büyük Segment" katsayısı uygulandı</div>
              </div>

              <!-- Param 2: Deposit Durma -->
              <div class="anim-fade-in delay-1" style="background:#0f2040; border:1px solid #1e3a5f; border-radius:8px; padding:14px;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                  <span style="font-size:12px; color:#94a3b8;">🏦 Deposit Durma Oranı (%38)</span>
                  <span style="font-size:13px; font-weight:700; color:#10b981;">+22 puan</span>
                </div>
                <div style="background:#1e293b; border-radius:4px; height:6px; overflow:hidden;">
                  <div style="height:100%; background:#10b981; width:72%; animation:barGrow 1.5s ease 0.2s forwards;"></div>
                </div>
                <div style="font-size:10px; color:#475569; margin-top:5px;">Gece mevduat → bankanın likidite katkısı yüksek</div>
              </div>

              <!-- Param 3: Salary Kitlesi -->
              <div class="anim-fade-in delay-1" style="background:#0f2040; border:1px solid #1e3a5f; border-radius:8px; padding:14px;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                  <span style="font-size:12px; color:#94a3b8;">💸 Salary Kitlesi (€64.5M)</span>
                  <span style="font-size:13px; font-weight:700; color:#f59e0b;">+35 puan</span>
                </div>
                <div style="background:#1e293b; border-radius:4px; height:6px; overflow:hidden;">
                  <div style="height:100%; background:#f59e0b; width:95%; animation:barGrow 1.5s ease 0.3s forwards;"></div>
                </div>
                <div style="font-size:10px; color:#475569; margin-top:5px;">€50M+ eşiği → en yüksek promosyon bandı</div>
              </div>

              <!-- Param 4: Sector Riski -->
              <div class="anim-fade-in delay-2" style="background:#0f2040; border:1px solid #1e3a5f; border-radius:8px; padding:14px;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                  <span style="font-size:12px; color:#94a3b8;">🏭 Sector (Teknoloji)</span>
                  <span style="font-size:13px; font-weight:700; color:#a78bfa;">+12 puan</span>
                </div>
                <div style="background:#1e293b; border-radius:4px; height:6px; overflow:hidden;">
                  <div style="height:100%; background:#a78bfa; width:45%; animation:barGrow 1.5s ease 0.4s forwards;"></div>
                </div>
                <div style="font-size:10px; color:#475569; margin-top:5px;">Büyüme sektörü → düşük churn riski, uzun LTV</div>
              </div>

              <!-- Param 5: Rekabet -->
              <div class="anim-fade-in delay-2" style="background:#0f2040; border:1px solid #1e3a5f; border-radius:8px; padding:14px;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                  <span style="font-size:12px; color:#94a3b8;">⚔ Rival Baskısı</span>
                  <span style="font-size:13px; font-weight:700; color:#ef4444;">+8 puan</span>
                </div>
                <div style="background:#1e293b; border-radius:4px; height:6px; overflow:hidden;">
                  <div style="height:100%; background:#ef4444; width:30%; animation:barGrow 1.5s ease 0.5s forwards;"></div>
                </div>
                <div style="font-size:10px; color:#475569; margin-top:5px;">Q2 sözleşme bitimi → acil kapma fırsatı</div>
              </div>

              <!-- Param 6: Cross-sell -->
              <div class="anim-fade-in delay-3" style="background:#0f2040; border:1px solid #1e3a5f; border-radius:8px; padding:14px;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                  <span style="font-size:12px; color:#94a3b8;">📈 Cross-sell Potansiyeli</span>
                  <span style="font-size:13px; font-weight:700; color:#34d399;">+15 puan</span>
                </div>
                <div style="background:#1e293b; border-radius:4px; height:6px; overflow:hidden;">
                  <div style="height:100%; background:#34d399; width:55%; animation:barGrow 1.5s ease 0.6s forwards;"></div>
                </div>
                <div style="font-size:10px; color:#475569; margin-top:5px;">Kredi kartı + konut kredisi upsell beklentisi</div>
              </div>
            </div>

            <!-- Total score bar -->
            <div class="anim-fade-in delay-4" style="background:linear-gradient(90deg, rgba(0,84,166,0.2), rgba(16,185,129,0.15)); border:1px solid #1d4ed8; border-radius:8px; padding:14px; display:flex; justify-content:space-between; align-items:center;">
              <div>
                <div style="font-size:11px; color:#93c5fd; margin-bottom:3px;">ALGORİTMA TOPLAM SKORU</div>
                <div style="font-size:28px; font-weight:800; color:#fff;">120 <span style="font-size:16px; color:#94a3b8;">/ 140</span></div>
              </div>
              <div style="text-align:right;">
                <div style="font-size:11px; color:#94a3b8; margin-bottom:3px;">Promosyon Bandı</div>
                <div style="font-size:18px; font-weight:700; color:#34d399;">BAND A — ÜST LİMİT</div>
                <div style="font-size:11px; color:#475569; margin-top:2px;">Teklif oluşturuluyor →</div>
              </div>
            </div>
          </div>
        </div>

        <!-- STEP 3: PROPOSAL OUTPUT (8s - end) -->
        <div class="sim-glass-panel anim-scale-in-step3" style="position:absolute; width:92%; max-width:820px; background:#fff; border-color:#0054a6; box-shadow:0 0 60px rgba(0,84,166,0.35); display:flex; flex-direction:column;">
          <!-- Word-like header -->
          <div style="background:linear-gradient(90deg, #0054a6, #1d4ed8); color:#fff; padding:10px 20px; display:flex; align-items:center; gap:12px;">
            <div style="background:#fff; color:#0054a6; padding:1px 6px; border-radius:3px; font-size:13px; font-weight:900;">W</div>
            <span style="font-weight:600; font-size:14px;">Payroll_Promo_Teklif_TeknolojAS.docx</span>
            <div style="margin-left:auto; background:rgba(255,255,255,0.2); padding:3px 10px; border-radius:10px; font-size:11px; font-weight:700;">✓ ONAYA HAZIR</div>
          </div>

          <div style="padding:24px 32px; display:flex; gap:28px;">
            <!-- Left: Proposal -->
            <div style="flex:2;">
              <div class="anim-slide-element" style="font-size:18px; font-weight:800; color:#0f172a; margin-bottom:4px;">Salary Ödemesi Promosyon Teklifi</div>
              <div class="anim-slide-element" style="font-size:12px; color:#64748b; margin-bottom:18px; animation-delay:8.2s;">Corporate Bankacılık · Teknoloji A.Ş. · Hazırlanma: March 2024</div>

              <!-- Offer details table -->
              <div class="anim-slide-element" style="margin-bottom:16px; animation-delay:8.3s;">
                <div style="font-size:11px; font-weight:700; color:#0054a6; margin-bottom:8px; text-transform:uppercase; letter-spacing:0.5px;">Teklif Detayları</div>
                <div style="border:1px solid #e2e8f0; border-radius:8px; overflow:hidden;">
                  <div style="display:grid; grid-template-columns:1.5fr 1fr; background:#f1f5f9; padding:8px 14px; font-size:11px; font-weight:700; color:#475569; text-transform:uppercase;">
                    <span>Kalem</span><span style="text-align:right;">Değer</span>
                  </div>
                  <div style="display:grid; grid-template-columns:1.5fr 1fr; padding:9px 14px; background:#fff; border-top:1px solid #e2e8f0; font-size:12px;">
                    <span style="color:#475569;">Kişi başı promosyon (nakit / çalışan)</span>
                    <span style="text-align:right; font-weight:700; color:#0054a6; font-size:14px;">€14.500</span>
                  </div>
                  <div style="display:grid; grid-template-columns:1.5fr 1fr; padding:9px 14px; background:#f8fafc; border-top:1px solid #e2e8f0; font-size:12px;">
                    <span style="color:#475569;">Toplam promosyon (1.240 çalışan)</span>
                    <span style="text-align:right; font-weight:700; color:#0f172a;">€17.98M</span>
                  </div>
                  <div style="display:grid; grid-template-columns:1.5fr 1fr; padding:9px 14px; background:#fff; border-top:1px solid #e2e8f0; font-size:12px;">
                    <span style="color:#475569;">Ödeme zamanlaması</span>
                    <span style="text-align:right; color:#475569;">İlk transfer → anında</span>
                  </div>
                  <div style="display:grid; grid-template-columns:1.5fr 1fr; padding:9px 14px; background:#f8fafc; border-top:1px solid #e2e8f0; font-size:12px;">
                    <span style="color:#475569;">Sözleşme süresi</span>
                    <span style="text-align:right; color:#475569;">2 year + 1 year opsiyon</span>
                  </div>
                  <div style="display:grid; grid-template-columns:1.5fr 1fr; padding:9px 14px; background:#fff; border-top:1px solid #e2e8f0; font-size:12px;">
                    <span style="color:#475569;">Estimated yearlık banka getirisi</span>
                    <span style="text-align:right; font-weight:700; color:#10b981;">€2.8M net</span>
                  </div>
                  <div style="display:grid; grid-template-columns:1.5fr 1fr; padding:9px 14px; background:#dbeafe; border-top:2px solid #0054a6; font-size:12px;">
                    <span style="color:#1e40af; font-weight:700;">Kazanma Olasılığı (algo skoru)</span>
                    <span style="text-align:right; font-weight:800; color:#1e40af; font-size:15px;">%87</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Right: KPI summary + approval -->
            <div style="flex:1; display:flex; flex-direction:column; gap:10px;">
              <div class="anim-slide-element" style="animation-delay:8.3s;">
                <div style="font-size:11px; font-weight:700; color:#64748b; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:8px;">Özet</div>
                <div style="display:flex; flex-direction:column; gap:8px;">
                  <div style="background:#dbeafe; border-radius:8px; padding:10px 14px; text-align:center;">
                    <div style="font-size:10px; color:#1e40af; font-weight:600; margin-bottom:2px;">KİŞİ BAŞI PROMO</div>
                    <div style="font-size:24px; font-weight:800; color:#0054a6;">€14.5K</div>
                  </div>
                  <div style="background:#dcfce7; border-radius:8px; padding:10px 14px; text-align:center;">
                    <div style="font-size:10px; color:#166534; font-weight:600; margin-bottom:2px;">TOPLAM TEKLIF</div>
                    <div style="font-size:20px; font-weight:800; color:#16a34a;">€17.98M</div>
                  </div>
                  <div style="background:#fef3c7; border-radius:8px; padding:10px 14px; text-align:center;">
                    <div style="font-size:10px; color:#92400e; font-weight:600; margin-bottom:2px;">KAZANMA İHTİMALİ</div>
                    <div style="font-size:24px; font-weight:800; color:#d97706;">%87</div>
                  </div>
                </div>
              </div>

              <!-- Approval chain -->
              <div class="anim-fade-in delay-5" style="margin-top:auto; padding-top:10px; border-top:1px dashed #e2e8f0;">
                <div style="font-size:10px; color:#94a3b8; margin-bottom:6px;">ONAY AKIŞI</div>
                <div style="display:flex; flex-direction:column; gap:4px;">
                  <div style="display:flex; align-items:center; gap:6px; font-size:11px;"><span style="color:#10b981; font-weight:700;">✓</span> <span style="color:#475569;">Getgo Motoru onayladı</span></div>
                  <div style="display:flex; align-items:center; gap:6px; font-size:11px;"><span style="color:#10b981; font-weight:700;">✓</span> <span style="color:#475569;">Risk limiti dahilinde</span></div>
                  <div style="display:flex; align-items:center; gap:6px; font-size:11px;"><span style="color:#f59e0b;">⏳</span> <span style="color:#475569;">Bölge Müdürü onayı</span></div>
                  <div style="display:flex; align-items:center; gap:6px; font-size:11px;"><span style="color:#d1d5db;">○</span> <span style="color:#9ca3af;">Customerye Gönderim</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <style>
          @keyframes barGrow { from { width: 0; } }
        </style>
      </div>
    `
  },


  // ==========================================
  // GETIR (Quick Commerce)
  // ==========================================
  'proj-getir-warehouse-web': {
    device: 'desktop',
    brandColor: '#5d3ebc',
    html: `
      <div style="width:100%; height:100%; background:#0f172a; display:flex; flex-direction:column; font-family:'Inter',sans-serif; overflow:hidden; position:relative;">

        <!-- TOP NAV BAR -->
        <div style="background:#1e293b; border-bottom:1px solid #334155; padding:0 20px; display:flex; align-items:center; gap:0; flex-shrink:0;">
          <div style="font-size:13px; font-weight:800; color:#a78bfa; padding:12px 16px 12px 0; border-right:1px solid #334155; margin-right:4px; letter-spacing:-0.3px;">🏭 WMS Panel</div>
          <div class="anim-tab-active" style="font-size:12px; color:#fff; padding:12px 14px; border-bottom:2px solid #a78bfa; cursor:pointer; font-weight:600;" data-sim-i18n="wms_tab_orders">🛋️ Orders</div>
          <div style="font-size:12px; color:#64748b; padding:12px 14px; cursor:pointer;" data-sim-i18n="wms_tab_couriers">🚴 Couriers</div>
          <div style="font-size:12px; color:#64748b; padding:12px 14px; cursor:pointer;" data-sim-i18n="wms_tab_count">🔢 Count</div>
          <div style="font-size:12px; color:#64748b; padding:12px 14px; cursor:pointer;" data-sim-i18n="wms_tab_expiry">⚠️ SKT</div>
          <div style="margin-left:auto; display:flex; align-items:center; gap:12px;">
            <div style="font-size:11px; color:#34d399; display:flex; align-items:center; gap:5px;"><div style="width:6px;height:6px;background:#34d399;border-radius:50%;"></div><span data-sim-i18n="wms_live">LIVE</span></div>
            <div style="font-size:11px; color:#94a3b8;" data-sim-i18n="wms_warehouse">Warehouse: Midtown-1</div>
          </div>
        </div>

        <!-- STEP 1: SİPARİŞ LİSTESİ (0-4s) -->
        <div class="anim-fade-out-step" style="position:absolute; top:43px; left:0; right:0; bottom:0; display:flex; flex-direction:column; overflow:hidden;">

          <!-- KPI Bar -->
          <div style="display:flex; gap:1px; background:#334155; flex-shrink:0;">
            <div style="flex:1; background:#0f172a; padding:10px 16px; display:flex; align-items:center; gap:10px;">
              <div>
                <div style="font-size:10px; color:#64748b; text-transform:uppercase; letter-spacing:0.5px;" data-sim-i18n="wms_pending">Bekleyen</div>
                <div style="font-size:22px; font-weight:800; color:#f59e0b;">47</div>
              </div>
            </div>
            <div style="flex:1; background:#0f172a; padding:10px 16px; display:flex; align-items:center; gap:10px;">
              <div>
                <div style="font-size:10px; color:#64748b; text-transform:uppercase; letter-spacing:0.5px;" data-sim-i18n="wms_processing">Hazırlanıyor</div>
                <div style="font-size:22px; font-weight:800; color:#3b82f6;">23</div>
              </div>
            </div>
            <div style="flex:1; background:#0f172a; padding:10px 16px; display:flex; align-items:center; gap:10px;">
              <div>
                <div style="font-size:10px; color:#64748b; text-transform:uppercase; letter-spacing:0.5px;">Kuryede</div>
                <div style="font-size:22px; font-weight:800; color:#a78bfa;">31</div>
              </div>
            </div>
            <div style="flex:1; background:#0f172a; padding:10px 16px; display:flex; align-items:center; gap:10px;">
              <div>
                <div style="font-size:10px; color:#64748b; text-transform:uppercase; letter-spacing:0.5px;">⚠ Problem</div>
                <div class="anim-swap-text" style="font-size:22px; font-weight:800; color:#ef4444; --new-text:'4';">5</div>
              </div>
            </div>
            <div style="flex:1; background:#0f172a; padding:10px 16px; display:flex; align-items:center; gap:10px;">
              <div>
                <div style="font-size:10px; color:#64748b; text-transform:uppercase; letter-spacing:0.5px;">Ort. Hazırlık</div>
                <div style="font-size:22px; font-weight:800; color:#34d399;">4m 12s</div>
              </div>
            </div>
          </div>

          <!-- Table header -->
          <div style="display:grid; grid-template-columns:90px 80px 1fr 90px 110px 110px 110px; gap:0; background:#1e293b; padding:8px 16px; font-size:10px; font-weight:700; color:#475569; text-transform:uppercase; letter-spacing:0.5px; border-bottom:1px solid #334155; flex-shrink:0;">
            <span>Order No</span>
            <span>Customer</span>
            <span>Productler</span>
            <span style="text-align:center;">Aktif Duration</span>
            <span style="text-align:center;">Picker</span>
            <span style="text-align:center;">Durum</span>
            <span style="text-align:center;">Priority</span>
          </div>

          <!-- Order rows -->
          <div style="overflow-y:auto; flex:1;">

            <!-- PROBLEM: Delayed -->
            <div style="display:grid; grid-template-columns:90px 80px 1fr 90px 110px 110px 110px; gap:0; padding:9px 16px; border-bottom:1px solid #1e293b; background:rgba(239,68,68,0.08); border-left:3px solid #ef4444; align-items:center;">
              <span style="font-size:12px; color:#fca5a5; font-weight:700;">#D-9921</span>
              <span style="font-size:11px; color:#94a3b8;">Ayşe K.</span>
              <span style="font-size:11px; color:#e2e8f0;">Milk 2L × 2, Ekmek × 1, Deterjan × 1</span>
              <span style="text-align:center;"><span style="background:#dc2626; color:#fff; padding:2px 7px; border-radius:10px; font-size:11px; font-weight:700;">⏱ 18:42</span></span>
              <span style="text-align:center; font-size:11px; color:#94a3b8;">Mehmet A.</span>
              <span style="text-align:center;"><span style="background:rgba(239,68,68,0.2); color:#fca5a5; padding:2px 8px; border-radius:8px; font-size:11px;">❌ Problem</span></span>
              <span style="text-align:center;"><span style="background:#dc2626; color:#fff; padding:2px 7px; border-radius:8px; font-size:10px; font-weight:700;">URGENT</span></span>
            </div>

            <!-- Normal: Hazırlanıyor -->
            <div style="display:grid; grid-template-columns:90px 80px 1fr 90px 110px 110px 110px; gap:0; padding:9px 16px; border-bottom:1px solid #1e293b; align-items:center;">
              <span style="font-size:12px; color:#e2e8f0; font-weight:600;">#D-9922</span>
              <span style="font-size:11px; color:#94a3b8;">Can B.</span>
              <span style="font-size:11px; color:#e2e8f0;">Domates 1kg, Biber, Limon × 3, Yogurt</span>
              <span style="text-align:center;"><span style="background:#1d4ed8; color:#93c5fd; padding:2px 7px; border-radius:10px; font-size:11px; font-weight:600;">⏱ 03:15</span></span>
              <span style="text-align:center; font-size:11px; color:#94a3b8;">Fatma S.</span>
              <span style="text-align:center;" class="anim-swap-text" style="--new-text:'✅ Hazır'"><span style="background:rgba(59,130,246,0.15); color:#93c5fd; padding:2px 8px; border-radius:8px; font-size:11px;">🔄 Picking</span></span>
              <span style="text-align:center;"><span style="background:rgba(99,102,241,0.15); color:#a5b4fc; padding:2px 7px; border-radius:8px; font-size:10px;">Normal</span></span>
            </div>

            <!-- Problem: Missing product -->
            <div style="display:grid; grid-template-columns:90px 80px 1fr 90px 110px 110px 110px; gap:0; padding:9px 16px; border-bottom:1px solid #1e293b; background:rgba(245,158,11,0.06); border-left:3px solid #f59e0b; align-items:center;">
              <span style="font-size:12px; color:#fcd34d; font-weight:700;">#D-9923</span>
              <span style="font-size:11px; color:#94a3b8;">Selin M.</span>
              <span style="font-size:11px; color:#e2e8f0;">Stockta yok: <span style="color:#f59e0b; font-weight:600;">Olive Oil 1L</span> — ikameli teklif bekliyor</span>
              <span style="text-align:center;"><span style="background:#92400e; color:#fcd34d; padding:2px 7px; border-radius:10px; font-size:11px; font-weight:600;">⏱ 09:07</span></span>
              <span style="text-align:center; font-size:11px; color:#94a3b8;">—</span>
              <span style="text-align:center;"><span style="background:rgba(245,158,11,0.2); color:#fcd34d; padding:2px 8px; border-radius:8px; font-size:11px;">⚠ Missing Product</span></span>
              <span style="text-align:center;"><span style="background:#92400e; color:#fcd34d; padding:2px 7px; border-radius:8px; font-size:10px; font-weight:700;">HIGH</span></span>
            </div>

            <!-- Kuryede -->
            <div style="display:grid; grid-template-columns:90px 80px 1fr 90px 110px 110px 110px; gap:0; padding:9px 16px; border-bottom:1px solid #1e293b; align-items:center;">
              <span style="font-size:12px; color:#e2e8f0; font-weight:600;">#D-9919</span>
              <span style="font-size:11px; color:#94a3b8;">Geti T.</span>
              <span style="font-size:11px; color:#94a3b8;">Su 19L, Makarna × 4, Hazır yemek</span>
              <span style="text-align:center;"><span style="background:rgba(167,139,250,0.2); color:#c4b5fd; padding:2px 7px; border-radius:10px; font-size:11px; font-weight:600;">⏱ 11:30</span></span>
              <span style="text-align:center; font-size:11px; color:#94a3b8;">Kurye: Emre</span>
              <span style="text-align:center;"><span style="background:rgba(167,139,250,0.2); color:#c4b5fd; padding:2px 8px; border-radius:8px; font-size:11px;">🚴 On Way</span></span>
              <span style="text-align:center;"><span style="background:rgba(99,102,241,0.15); color:#a5b4fc; padding:2px 7px; border-radius:8px; font-size:10px;">Normal</span></span>
            </div>

            <!-- Normal: Bekleyen -->
            <div style="display:grid; grid-template-columns:90px 80px 1fr 90px 110px 110px 110px; gap:0; padding:9px 16px; border-bottom:1px solid #1e293b; align-items:center; opacity:0.75;">
              <span style="font-size:12px; color:#e2e8f0; font-weight:600;">#D-9924</span>
              <span style="font-size:11px; color:#94a3b8;">Hande Y.</span>
              <span style="font-size:11px; color:#94a3b8;">Eggs × 30, Cheese, Butter</span>
              <span style="text-align:center;"><span style="background:rgba(100,116,139,0.2); color:#94a3b8; padding:2px 7px; border-radius:10px; font-size:11px;">⏱ 00:45</span></span>
              <span style="text-align:center; font-size:11px; color:#94a3b8;">—</span>
              <span style="text-align:center;"><span style="background:rgba(100,116,139,0.15); color:#94a3b8; padding:2px 8px; border-radius:8px; font-size:11px;">📋 Waiting</span></span>
              <span style="text-align:center;"><span style="background:rgba(99,102,241,0.15); color:#a5b4fc; padding:2px 7px; border-radius:8px; font-size:10px;">Normal</span></span>
            </div>

            <!-- Problem: Address not found -->
            <div style="display:grid; grid-template-columns:90px 80px 1fr 90px 110px 110px 110px; gap:0; padding:9px 16px; border-bottom:1px solid #1e293b; background:rgba(239,68,68,0.06); border-left:3px solid #ef4444; align-items:center;">
              <span style="font-size:12px; color:#fca5a5; font-weight:700;">#D-9918</span>
              <span style="font-size:11px; color:#94a3b8;">Kerem Ö.</span>
              <span style="font-size:11px; color:#e2e8f0;">Delivery issue: <span style="color:#ef4444;">Address not found</span>, customer unreachable</span>
              <span style="text-align:center;"><span style="background:#dc2626; color:#fff; padding:2px 7px; border-radius:10px; font-size:11px; font-weight:700;">⏱ 22:11</span></span>
              <span style="text-align:center; font-size:11px; color:#94a3b8;">Kurye: Burak</span>
              <span style="text-align:center;"><span style="background:rgba(239,68,68,0.2); color:#fca5a5; padding:2px 8px; border-radius:8px; font-size:11px;">❌ Problem</span></span>
              <span style="text-align:center;"><span style="background:#dc2626; color:#fff; padding:2px 7px; border-radius:8px; font-size:10px; font-weight:700;">URGENT</span></span>
            </div>

          </div>
        </div>

        <!-- STEP 2: KURYE TAKİP + SAYIM (4-8s) -->
        <div class="anim-slide-up-step2 anim-fade-out-step2" style="position:absolute; top:43px; left:0; right:0; bottom:0; display:flex; gap:0; overflow:hidden;">

          <!-- Left: Courier map -->
          <div style="flex:1.3; background:#0a1628; border-right:1px solid #1e293b; display:flex; flex-direction:column;">
            <div style="padding:10px 16px; border-bottom:1px solid #1e293b; font-size:12px; font-weight:700; color:#a78bfa;">🚴 Courier Tracking Map — Midtown Region</div>
            <!-- Pseudo-map -->
            <div style="flex:1; position:relative; margin:12px; background:#0f2040; border-radius:8px; overflow:hidden; border:1px solid #1e3a5f;">
              <!-- Grid lines (streets) -->
              <div style="position:absolute;inset:0; background: repeating-linear-gradient(0deg, transparent, transparent 40px, rgba(30,58,95,0.4) 40px, rgba(30,58,95,0.4) 41px), repeating-linear-gradient(90deg, transparent, transparent 60px, rgba(30,58,95,0.4) 60px, rgba(30,58,95,0.4) 61px);"></div>
              <!-- Street labels -->
              <div style="position:absolute;top:8px;left:12px;font-size:9px;color:#334155;font-weight:600;">MAIN ST.</div>
              <div style="position:absolute;top:88px;left:12px;font-size:9px;color:#334155;font-weight:600;">MODA CAD.</div>

              <!-- Courier dots -->
              <div style="position:absolute;top:25%;left:30%;">
                <div style="width:14px;height:14px;background:#34d399;border-radius:50%;border:2px solid #fff;box-shadow:0 0 10px #34d399;animation:pulseDot 1.5s ease-in-out infinite;"></div>
                <div style="position:absolute;top:-18px;left:-10px;background:#0f172a;border:1px solid #34d399;color:#34d399;font-size:9px;font-weight:700;padding:2px 5px;border-radius:4px;white-space:nowrap;">Emre 🛵 #D-9919</div>
              </div>
              <div style="position:absolute;top:55%;left:60%;">
                <div style="width:14px;height:14px;background:#ef4444;border-radius:50%;border:2px solid #fff;box-shadow:0 0 10px #ef4444;animation:pulseDot 1.5s ease-in-out infinite 0.3s;"></div>
                <div style="position:absolute;top:-18px;left:-10px;background:#0f172a;border:1px solid #ef4444;color:#fca5a5;font-size:9px;font-weight:700;padding:2px 5px;border-radius:4px;white-space:nowrap;">Burak ⚠ #D-9918</div>
              </div>
              <div style="position:absolute;top:40%;left:70%;">
                <div style="width:14px;height:14px;background:#a78bfa;border-radius:50%;border:2px solid #fff;box-shadow:0 0 10px #a78bfa;animation:pulseDot 1.5s ease-in-out infinite 0.6s;"></div>
                <div style="position:absolute;top:-18px;left:-10px;background:#0f172a;border:1px solid #a78bfa;color:#c4b5fd;font-size:9px;font-weight:700;padding:2px 5px;border-radius:4px;white-space:nowrap;">Serkan 🛵 Idle</div>
              </div>
              <div style="position:absolute;top:70%;left:20%;">
                <div style="width:14px;height:14px;background:#f59e0b;border-radius:50%;border:2px solid #fff;box-shadow:0 0 8px #f59e0b;animation:pulseDot 1.5s ease-in-out infinite 0.9s;"></div>
                <div style="position:absolute;top:-18px;left:-10px;background:#0f172a;border:1px solid #f59e0b;color:#fcd34d;font-size:9px;font-weight:700;padding:2px 5px;border-radius:4px;white-space:nowrap;">Mert 🛵 #D-9916</div>
              </div>

              <!-- Legend -->
              <div style="position:absolute;bottom:8px;right:8px;background:rgba(15,23,42,0.9);border:1px solid #1e293b;border-radius:6px;padding:6px 8px;font-size:9px;">
                <div style="display:flex;align-items:center;gap:4px;color:#e2e8f0;margin-bottom:3px;"><div style="width:8px;height:8px;background:#34d399;border-radius:50%;"></div> Teslimat yolunda</div>
                <div style="display:flex;align-items:center;gap:4px;color:#e2e8f0;margin-bottom:3px;"><div style="width:8px;height:8px;background:#ef4444;border-radius:50%;"></div> Problem kurye</div>
                <div style="display:flex;align-items:center;gap:4px;color:#e2e8f0;"><div style="width:8px;height:8px;background:#a78bfa;border-radius:50%;"></div> Idle</div>
              </div>
            </div>
          </div>

          <!-- Right: Count Paneli -->
          <div style="flex:1; display:flex; flex-direction:column; overflow:hidden;">
            <div style="padding:10px 16px; border-bottom:1px solid #1e293b; font-size:12px; font-weight:700; color:#a78bfa;">🔢 Active Count Tasks</div>
            <div style="padding:12px 14px; overflow-y:auto; flex:1; display:flex; flex-direction:column; gap:10px;">

              <!-- Count task 1: Completed -->
              <div style="background:#0f2040; border:1px solid #1e3a5f; border-radius:8px; padding:12px; border-left:3px solid #34d399;">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                  <span style="font-size:12px;font-weight:700;color:#e2e8f0;">SKU-4421 · Milk 1L (Ulker)</span>
                  <span style="background:#064e3b;color:#34d399;font-size:10px;padding:2px 7px;border-radius:8px;font-weight:700;">✓ Donelandı</span>
                </div>
                <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;font-size:11px;">
                  <div style="text-align:center;"><div style="color:#64748b;margin-bottom:2px;">Sistem</div><div style="font-size:18px;font-weight:800;color:#3b82f6;">48</div></div>
                  <div style="text-align:center;"><div style="color:#64748b;margin-bottom:2px;">Fizik</div><div style="font-size:18px;font-weight:800;color:#34d399;">46</div></div>
                  <div style="text-align:center;"><div style="color:#64748b;margin-bottom:2px;">Difference</div><div style="font-size:18px;font-weight:800;color:#ef4444;">−2</div></div>
                </div>
                <div style="font-size:10px;color:#475569;margin-top:6px;">Location: A-3-12 · Counter: Fatma H. · 14:32</div>
              </div>

              <!-- Count task 2: In progress -->
              <div style="background:#0f2040; border:1px solid #1e3a5f; border-radius:8px; padding:12px; border-left:3px solid #f59e0b;">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                  <span style="font-size:12px;font-weight:700;color:#e2e8f0;">SKU-2287 · Yogurt 500g (SEK)</span>
                  <span style="background:#431407;color:#fcd34d;font-size:10px;padding:2px 7px;border-radius:8px;font-weight:700;">⏳ Devam ediyor</span>
                </div>
                <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;font-size:11px;">
                  <div style="text-align:center;"><div style="color:#64748b;margin-bottom:2px;">Sistem</div><div style="font-size:18px;font-weight:800;color:#3b82f6;">120</div></div>
                  <div style="text-align:center;"><div style="color:#64748b;margin-bottom:2px;">Fizik</div><div style="font-size:18px;font-weight:800;color:#f59e0b;">—</div></div>
                  <div style="text-align:center;"><div style="color:#64748b;margin-bottom:2px;">Difference</div><div style="font-size:18px;font-weight:800;color:#475569;">?</div></div>
                </div>
                <div style="font-size:10px;color:#475569;margin-top:6px;">Location: B-1-04 · Counter: Geti K. · Start: 14:45</div>
              </div>

              <!-- Count task 3: Pending -->
              <div style="background:#0f2040; border:1px solid #1e3a5f; border-radius:8px; padding:12px; border-left:3px solid #334155; opacity:0.7;">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                  <span style="font-size:12px;font-weight:700;color:#94a3b8;">SKU-3390 · Meyve Suyu 1L (Cappy)</span>
                  <span style="background:#1e293b;color:#64748b;font-size:10px;padding:2px 7px;border-radius:8px;">📋 Waiting</span>
                </div>
                <div style="font-size:10px;color:#475569;">Location: C-2-08 · Atanmadı</div>
              </div>
            </div>
          </div>
        </div>

        <!-- STEP 3: SKT GEÇMİŞ PRODUCTS (8s-end) -->
        <div class="anim-scale-in-step3" style="position:absolute; top:43px; left:0; right:0; bottom:0; display:flex; flex-direction:column; overflow:hidden;">
          <div style="padding:10px 16px; border-bottom:1px solid #334155; background:#1e293b; display:flex; align-items:center; gap:10px; flex-shrink:0;">
            <span style="font-size:12px; font-weight:700; color:#ef4444;">⚠️ Son Kullanma Tarihi Uyarıları</span>
            <span style="background:#dc2626; color:#fff; font-size:10px; font-weight:700; padding:2px 8px; border-radius:10px;">12 products critical</span>
            <span style="margin-left:auto; font-size:11px; color:#64748b;">Automatic scan: ran at 22:15</span>
          </div>

          <!-- Filter tabs -->
          <div style="display:flex; gap:0; background:#0f172a; border-bottom:1px solid #1e293b; flex-shrink:0;">
            <div style="font-size:11px; font-weight:700; color:#ef4444; padding:8px 14px; border-bottom:2px solid #ef4444; cursor:pointer;">🔴 Expired (12)</div>
            <div style="font-size:11px; color:#64748b; padding:8px 14px; cursor:pointer;">🟡 Bu hafta biter (27)</div>
            <div style="font-size:11px; color:#64748b; padding:8px 14px; cursor:pointer;">🟢 Normal</div>
          </div>

          <!-- Table header -->
          <div style="display:grid; grid-template-columns:60px 1fr 80px 100px 90px 90px 100px; gap:0; padding:7px 16px; font-size:10px; font-weight:700; color:#475569; text-transform:uppercase; background:#1e293b; border-bottom:1px solid #334155; flex-shrink:0;">
            <span>SKU</span><span>Product Name</span><span style="text-align:center;">Qty</span><span style="text-align:center;">Location</span><span style="text-align:center;">Lot No</span><span style="text-align:center;">SKT</span><span style="text-align:center;">Action</span>
          </div>

          <!-- Items -->
          <div style="overflow-y:auto; flex:1;">
            <div class="anim-fade-in" style="display:grid; grid-template-columns:60px 1fr 80px 100px 90px 90px 100px; gap:0; padding:8px 16px; border-bottom:1px solid #1e293b; background:rgba(239,68,68,0.08); border-left:3px solid #ef4444; align-items:center;">
              <span style="font-size:11px;color:#94a3b8;">1142</span>
              <span style="font-size:12px;font-weight:600;color:#e2e8f0;">Labne Cheese 400g</span>
              <span style="text-align:center;font-size:12px;color:#fca5a5;font-weight:700;">× 18</span>
              <span style="text-align:center;"><span style="background:#1e293b;color:#a78bfa;font-size:11px;padding:2px 6px;border-radius:4px;font-weight:600;">A-02-14</span></span>
              <span style="text-align:center;font-size:11px;color:#94a3b8;">L240305</span>
              <span style="text-align:center;"><span style="background:#dc2626;color:#fff;font-size:10px;padding:2px 6px;border-radius:6px;font-weight:700;">08.03.2026</span></span>
              <span style="text-align:center;"><span style="background:rgba(239,68,68,0.2);color:#fca5a5;font-size:10px;padding:2px 7px;border-radius:6px;cursor:pointer;">🗑 Dispose</span></span>
            </div>
            <div class="anim-fade-in delay-1" style="display:grid; grid-template-columns:60px 1fr 80px 100px 90px 90px 100px; gap:0; padding:8px 16px; border-bottom:1px solid #1e293b; background:rgba(239,68,68,0.06); border-left:3px solid #ef4444; align-items:center;">
              <span style="font-size:11px;color:#94a3b8;">2891</span>
              <span style="font-size:12px;font-weight:600;color:#e2e8f0;">Fresh Meatballs 250g</span>
              <span style="text-align:center;font-size:12px;color:#fca5a5;font-weight:700;">× 6</span>
              <span style="text-align:center;"><span style="background:#1e293b;color:#a78bfa;font-size:11px;padding:2px 6px;border-radius:4px;font-weight:600;">B-01-03</span></span>
              <span style="text-align:center;font-size:11px;color:#94a3b8;">L240307</span>
              <span style="text-align:center;"><span style="background:#dc2626;color:#fff;font-size:10px;padding:2px 6px;border-radius:6px;font-weight:700;">10.03.2026</span></span>
              <span style="text-align:center;"><span style="background:rgba(239,68,68,0.2);color:#fca5a5;font-size:10px;padding:2px 7px;border-radius:6px;cursor:pointer;">🗑 Dispose</span></span>
            </div>
            <div class="anim-fade-in delay-1" style="display:grid; grid-template-columns:60px 1fr 80px 100px 90px 90px 100px; gap:0; padding:8px 16px; border-bottom:1px solid #1e293b; background:rgba(239,68,68,0.04); border-left:3px solid #ef4444; align-items:center;">
              <span style="font-size:11px;color:#94a3b8;">0774</span>
              <span style="font-size:12px;font-weight:600;color:#e2e8f0;">Monthran 500ml (12'li koli)</span>
              <span style="text-align:center;font-size:12px;color:#fca5a5;font-weight:700;">× 2 koli</span>
              <span style="text-align:center;"><span style="background:#1e293b;color:#a78bfa;font-size:11px;padding:2px 6px;border-radius:4px;font-weight:600;">A-04-07</span></span>
              <span style="text-align:center;font-size:11px;color:#94a3b8;">L240301</span>
              <span style="text-align:center;"><span style="background:#dc2626;color:#fff;font-size:10px;padding:2px 6px;border-radius:6px;font-weight:700;">11.03.2026</span></span>
              <span style="text-align:center;"><span style="background:rgba(239,68,68,0.2);color:#fca5a5;font-size:10px;padding:2px 7px;border-radius:6px;cursor:pointer;">🗑 Dispose</span></span>
            </div>
            <div class="anim-fade-in delay-2" style="display:grid; grid-template-columns:60px 1fr 80px 100px 90px 90px 100px; gap:0; padding:8px 16px; border-bottom:1px solid #1e293b; align-items:center; opacity:0.85;">
              <span style="font-size:11px;color:#94a3b8;">3312</span>
              <span style="font-size:12px;font-weight:600;color:#e2e8f0;">Mixed Appetizers 200g</span>
              <span style="text-align:center;font-size:12px;color:#fca5a5;font-weight:700;">× 9</span>
              <span style="text-align:center;"><span style="background:#1e293b;color:#a78bfa;font-size:11px;padding:2px 6px;border-radius:4px;font-weight:600;">C-03-11</span></span>
              <span style="text-align:center;font-size:11px;color:#94a3b8;">L240302</span>
              <span style="text-align:center;"><span style="background:#dc2626;color:#fff;font-size:10px;padding:2px 6px;border-radius:6px;font-weight:700;">09.03.2026</span></span>
              <span style="text-align:center;"><span style="background:rgba(239,68,68,0.2);color:#fca5a5;font-size:10px;padding:2px 7px;border-radius:6px;cursor:pointer;">🗑 Dispose</span></span>
            </div>
            <div class="anim-fade-in delay-2" style="display:grid; grid-template-columns:60px 1fr 80px 100px 90px 90px 100px; gap:0; padding:8px 16px; border-bottom:1px solid #1e293b; align-items:center; opacity:0.75;">
              <span style="font-size:11px;color:#94a3b8;">5503</span>
              <span style="font-size:12px;font-weight:600;color:#e2e8f0;">Krema 200ml</span>
              <span style="text-align:center;font-size:12px;color:#fca5a5;font-weight:700;">× 14</span>
              <span style="text-align:center;"><span style="background:#1e293b;color:#a78bfa;font-size:11px;padding:2px 6px;border-radius:4px;font-weight:600;">B-02-09</span></span>
              <span style="text-align:center;font-size:11px;color:#94a3b8;">L240228</span>
              <span style="text-align:center;"><span style="background:#dc2626;color:#fff;font-size:10px;padding:2px 6px;border-radius:6px;font-weight:700;">07.03.2026</span></span>
              <span style="text-align:center;"><span style="background:rgba(239,68,68,0.2);color:#fca5a5;font-size:10px;padding:2px 7px;border-radius:6px;cursor:pointer;">🗑 Dispose</span></span>
            </div>
          </div>

          <!-- Summary bar -->
          <div class="anim-fade-in delay-5" style="background:#1e293b; border-top:1px solid #334155; padding:10px 16px; display:flex; align-items:center; gap:20px; flex-shrink:0;">
            <span style="font-size:11px;color:#ef4444;font-weight:700;">🔴 12 ürün SKT geçmiş — Disposal approval required</span>
            <span style="font-size:11px;color:#94a3b8;">Estimated kayıp: <strong style="color:#fca5a5;">€4.280</strong></span>
            <div style="margin-left:auto; background:#dc2626; color:#fff; font-size:11px; font-weight:700; padding:5px 14px; border-radius:6px; cursor:pointer;">📋 Submit for Approval</div>
          </div>
        </div>

        <style>
          @keyframes pulseDot { 0%,100% { opacity:1; transform:scale(1); } 50% { opacity:0.6; transform:scale(1.3); } }
        </style>
      </div>
    `
  },
  'proj-getir-warehouse-mobile': {
    device: 'mobile',
    brandColor: '#5d3ebc',
    html: `
      <div style="width:100%; height:100%; background:#0f172a; display:flex; flex-direction:column; font-family:'Inter',sans-serif; overflow:hidden; position:relative;">

        <!-- STATUS BAR -->
        <div style="background:#1e293b; padding:6px 14px; display:flex; justify-content:space-between; align-items:center; flex-shrink:0; border-bottom:1px solid #334155;">
          <div style="font-size:10px; font-weight:800; color:#a78bfa; letter-spacing:-0.3px;" data-sim-i18n="mob_terminal">📱 DEPOT TERMINAL</div>
          <div style="display:flex; align-items:center; gap:8px;">
            <div style="font-size:9px; color:#34d399; display:flex; align-items:center; gap:3px;"><div style="width:5px;height:5px;background:#34d399;border-radius:50%;"></div>Midtown-1</div>
            <div style="font-size:9px; color:#94a3b8;">Mehmet A.</div>
          </div>
        </div>

        <!-- ======= SCREEN 1: MAIN MENU (0-2s) ======= -->
        <div class="wms-screen wms-s1" style="padding:12px; gap:8px;">
          <div style="font-size:13px; font-weight:700; color:#e2e8f0; margin-bottom:4px;" data-sim-i18n="mob_title">Select Task</div>

          <!-- Task 1: Order Picking -->
          <div style="background:linear-gradient(135deg, #1e1b4b, #312e81); border:1px solid #4f46e5; border-radius:10px; padding:12px 14px; display:flex; align-items:center; gap:10px;">
            <div style="width:36px; height:36px; background:#4f46e5; border-radius:8px; display:flex; align-items:center; justify-content:center; font-size:18px; flex-shrink:0;">📦</div>
            <div style="flex:1;">
              <div style="font-size:13px; font-weight:700; color:#e2e8f0;" data-sim-i18n="mob_task1_title">Order Picking</div>
              <div style="font-size:10px; color:#818cf8; margin-top:1px;" data-sim-i18n="mob_task1_sub">3 active orders pending</div>
            </div>
            <div style="background:#4f46e5; color:#fff; font-size:10px; font-weight:700; padding:3px 8px; border-radius:12px;">3</div>
          </div>

          <!-- Task 2: Count -->
          <div style="background:linear-gradient(135deg, #0c2a1e, #064e3b); border:1px solid #059669; border-radius:10px; padding:12px 14px; display:flex; align-items:center; gap:10px;">
            <div style="width:36px; height:36px; background:#059669; border-radius:8px; display:flex; align-items:center; justify-content:center; font-size:18px; flex-shrink:0;">🔢</div>
            <div style="flex:1;">
              <div style="font-size:13px; font-weight:700; color:#e2e8f0;" data-sim-i18n="mob_task2_title">Stock Count</div>
              <div style="font-size:10px; color:#34d399; margin-top:1px;" data-sim-i18n="mob_task2_sub">2 count tasks</div>
            </div>
            <div style="background:#059669; color:#fff; font-size:10px; font-weight:700; padding:3px 8px; border-radius:12px;">2</div>
          </div>

          <!-- Task 3: Waste Sorting -->
          <div style="background:linear-gradient(135deg, #2d1515, #7f1d1d); border:1px solid #dc2626; border-radius:10px; padding:12px 14px; display:flex; align-items:center; gap:10px;">
            <div style="width:36px; height:36px; background:#dc2626; border-radius:8px; display:flex; align-items:center; justify-content:center; font-size:18px; flex-shrink:0;">🗑️</div>
            <div style="flex:1;">
              <div style="font-size:13px; font-weight:700; color:#e2e8f0;" data-sim-i18n="mob_task3_title">Waste Sorting</div>
              <div style="font-size:10px; color:#fca5a5; margin-top:1px;" data-sim-i18n="mob_task3_sub">12 expired products</div>
            </div>
            <div style="background:#dc2626; color:#fff; font-size:10px; font-weight:700; padding:3px 8px; border-radius:12px;">12</div>
          </div>

          <!-- Task 4: Product Receipt -->
          <div style="background:linear-gradient(135deg, #0c1a2e, #1e3a5f); border:1px solid #3b82f6; border-radius:10px; padding:12px 14px; display:flex; align-items:center; gap:10px;">
            <div style="width:36px; height:36px; background:#3b82f6; border-radius:8px; display:flex; align-items:center; justify-content:center; font-size:18px; flex-shrink:0;">🚛</div>
            <div style="flex:1;">
              <div style="font-size:13px; font-weight:700; color:#e2e8f0;" data-sim-i18n="mob_task4_title">Product Receipt</div>
              <div style="font-size:10px; color:#93c5fd; margin-top:1px;" data-sim-i18n="mob_task4_sub">1 TIR bekleniyor</div>
            </div>
            <div style="background:#3b82f6; color:#fff; font-size:10px; font-weight:700; padding:3px 8px; border-radius:12px;">1</div>
          </div>

          <!-- Task 5: Missing Product -->
          <div style="background:linear-gradient(135deg, #1c1507, #431a00); border:1px solid #f59e0b; border-radius:10px; padding:12px 14px; display:flex; align-items:center; gap:10px;">
            <div style="width:36px; height:36px; background:#f59e0b; border-radius:8px; display:flex; align-items:center; justify-content:center; font-size:18px; flex-shrink:0;">⚠️</div>
            <div style="flex:1;">
              <div style="font-size:13px; font-weight:700; color:#e2e8f0;" data-sim-i18n="mob_task5_title">Missing Item Notification</div>
              <div style="font-size:10px; color:#fcd34d; margin-top:1px;" data-sim-i18n="mob_task5_sub">Quick report</div>
            </div>
          </div>
        </div>

        <!-- ======= SCREEN 2: ORDER PICKING (2-5s) ======= -->
        <div class="wms-screen wms-s2">

          <!-- Header -->
          <div style="background:#1e1b4b; padding:10px 14px; display:flex; align-items:center; gap:8px; flex-shrink:0;">
            <div style="font-size:10px; color:#818cf8;">← Back</div>
            <div style="flex:1; text-align:center;">
              <div style="font-size:12px; font-weight:700; color:#e2e8f0;" data-sim-i18n="mob_pick_header">📦 Order Picking</div>
              <div style="font-size:10px; color:#818cf8;">#D-9922 · Can B.</div>
            </div>
            <div style="font-size:10px; color:#34d399; font-weight:700;">3/7</div>
          </div>

          <!-- Scanner area -->
          <div style="background:#0a0f1e; margin:10px 12px 6px; border-radius:10px; padding:10px; border:1px dashed #334155; display:flex; align-items:center; gap:8px; flex-shrink:0;">
            <div style="font-size:20px;">📷</div>
            <div>
              <div style="font-size:11px; font-weight:600; color:#a78bfa;" data-sim-i18n="mob_pick_scanning">Scanning Barcode...</div>
              <div style="font-size:10px; color:#475569;" data-sim-i18n="mob_pick_camera">Camera active · Aisle A-04</div>
            </div>
            <div style="margin-left:auto; background:#4f46e5; color:#fff; font-size:10px; padding:4px 10px; border-radius:6px; font-weight:600;">SCAN</div>
          </div>

          <!-- Current item being picked -->
          <div style="margin:0 12px 8px; background:#1e1b4b; border:1px solid #4f46e5; border-radius:10px; padding:12px; flex-shrink:0;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
              <div style="font-size:11px; color:#818cf8; font-weight:600;">Next Item</div>
              <div style="background:#4f46e5; color:#fff; font-size:9px; padding:2px 6px; border-radius:6px;">Aisle A-04-07</div>
            </div>
            <div style="font-size:14px; font-weight:700; color:#e2e8f0; margin-bottom:4px;">Domates 1kg</div>
            <div style="font-size:11px; color:#94a3b8;">SKU: 2201 · Adet: <strong style="color:#a78bfa;">2</strong></div>
            <div style="display:flex; gap:8px; margin-top:10px;">
              <div style="flex:1; background:#064e3b; color:#34d399; font-size:12px; font-weight:700; padding:8px; border-radius:8px; text-align:center;">✓ Collected</div>
              <div style="flex:1; background:#1e293b; color:#94a3b8; font-size:12px; padding:8px; border-radius:8px; text-align:center;">✗ Not found</div>
            </div>
          </div>

          <!-- Item checklist -->
          <div style="flex:1; overflow-y:auto; margin:0 12px; display:flex; flex-direction:column; gap:6px;">
            <div style="display:flex; align-items:center; gap:8px; background:#0a1628; border-radius:8px; padding:8px 10px;">
              <div style="width:18px; height:18px; background:#064e3b; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:10px; color:#34d399; flex-shrink:0;">✓</div>
              <div style="flex:1; font-size:11px; color:#94a3b8; text-decoration:line-through;">Biber × 1</div>
              <div style="font-size:10px; color:#34d399; font-weight:600;">A-04</div>
            </div>
            <div style="display:flex; align-items:center; gap:8px; background:#0a1628; border-radius:8px; padding:8px 10px;">
              <div style="width:18px; height:18px; background:#064e3b; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:10px; color:#34d399; flex-shrink:0;">✓</div>
              <div style="flex:1; font-size:11px; color:#94a3b8; text-decoration:line-through;">Limon × 3</div>
              <div style="font-size:10px; color:#34d399; font-weight:600;">A-04</div>
            </div>
            <div style="display:flex; align-items:center; gap:8px; background:#0a1628; border-radius:8px; padding:8px 10px;">
              <div style="width:18px; height:18px; background:#064e3b; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:10px; color:#34d399; flex-shrink:0;">✓</div>
              <div style="flex:1; font-size:11px; color:#94a3b8; text-decoration:line-through;">Domates 1kg × 2</div>
              <div style="font-size:10px; color:#34d399; font-weight:600;">A-04</div>
            </div>
            <div style="display:flex; align-items:center; gap:8px; background:#1e1b4b; border:1px solid #4f46e5; border-radius:8px; padding:8px 10px;">
              <div style="width:18px; height:18px; border:2px solid #4f46e5; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:10px; color:#818cf8; flex-shrink:0;">→</div>
              <div style="flex:1; font-size:11px; color:#e2e8f0; font-weight:600;">Yogurt 500g</div>
              <div style="font-size:10px; color:#818cf8; font-weight:600;">B-01</div>
            </div>
            <div style="display:flex; align-items:center; gap:8px; background:#0a1628; border-radius:8px; padding:8px 10px; opacity:0.5;">
              <div style="width:18px; height:18px; border:1px solid #334155; border-radius:50%; flex-shrink:0;"></div>
              <div style="flex:1; font-size:11px; color:#64748b;">Milk 1L × 2</div>
              <div style="font-size:10px; color:#334155;">C-02</div>
            </div>
          </div>

          <!-- Bottom progress -->
          <div style="background:#1e293b; padding:8px 14px; border-top:1px solid #334155; flex-shrink:0;">
            <div style="display:flex; justify-content:space-between; font-size:10px; color:#94a3b8; margin-bottom:4px;"><span>Progress</span><span style="color:#a78bfa; font-weight:700;">3/7 items</span></div>
            <div style="background:#0f172a; border-radius:4px; height:4px; overflow:hidden;"><div style="height:100%; width:43%; background:linear-gradient(90deg,#4f46e5,#818cf8);"></div></div>
          </div>
        </div>

        <!-- ======= SCREEN 3: STOK SAYIMI (5-8s) ======= -->
        <div class="wms-screen wms-s3">

          <!-- Header -->
          <div style="background:#064e3b; padding:10px 14px; display:flex; align-items:center; gap:8px; flex-shrink:0;">
            <div style="font-size:10px; color:#6ee7b7;">← Back</div>
            <div style="flex:1; text-align:center;">
              <div style="font-size:12px; font-weight:700; color:#e2e8f0;">🔢 Stock Count</div>
              <div style="font-size:10px; color:#6ee7b7;">Location: B-01-04 · Yogurt rafı</div>
            </div>
          </div>

          <!-- SKU card -->
          <div style="margin:10px 12px 6px; background:#0c2a1e; border:1px solid #059669; border-radius:10px; padding:12px; flex-shrink:0;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
              <div style="font-size:10px; color:#6ee7b7; font-weight:600;">SKU-2287</div>
              <div style="font-size:10px; color:#94a3b8;">Lot: L240307</div>
            </div>
            <div style="font-size:15px; font-weight:700; color:#e2e8f0; margin-bottom:2px;">Yogurt 500g (SEK)</div>
            <div style="font-size:10px; color:#94a3b8;">SKT: 14.03.2026 · Raf: B-01-04</div>
          </div>

          <!-- Count comparison -->
          <div style="margin:0 12px 8px; display:grid; grid-template-columns:1fr 1fr; gap:8px; flex-shrink:0;">
            <div style="background:#0a1628; border:1px solid #1e3a5f; border-radius:10px; padding:12px; text-align:center;">
              <div style="font-size:10px; color:#64748b; margin-bottom:4px;">SYSTEM</div>
              <div style="font-size:28px; font-weight:800; color:#3b82f6;">120</div>
              <div style="font-size:9px; color:#475569;">adet (kayıt)</div>
            </div>
            <div style="background:#0c2a1e; border:2px solid #059669; border-radius:10px; padding:12px; text-align:center;">
              <div style="font-size:10px; color:#6ee7b7; margin-bottom:4px;">PHYSICAL</div>
              <div style="font-size:28px; font-weight:800; color:#34d399;" class="anim-swap-text" style="--new-text:'117';">—</div>
              <div style="font-size:9px; color:#6ee7b7;">elle sayım</div>
            </div>
          </div>

          <!-- Number input pad -->
          <div style="margin:0 12px 8px; flex-shrink:0;">
            <div style="background:#0a1628; border:1px solid #334155; border-radius:8px; padding:10px 14px; font-size:22px; font-weight:800; color:#e2e8f0; text-align:center; letter-spacing:4px; margin-bottom:6px;">117</div>
            <div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:4px;">
              <div style="background:#1e293b; color:#e2e8f0; font-size:14px; font-weight:600; padding:8px; border-radius:6px; text-align:center;">1</div>
              <div style="background:#1e293b; color:#e2e8f0; font-size:14px; font-weight:600; padding:8px; border-radius:6px; text-align:center;">2</div>
              <div style="background:#1e293b; color:#e2e8f0; font-size:14px; font-weight:600; padding:8px; border-radius:6px; text-align:center;">3</div>
              <div style="background:#1e293b; color:#e2e8f0; font-size:14px; font-weight:600; padding:8px; border-radius:6px; text-align:center;">4</div>
              <div style="background:#1e293b; color:#e2e8f0; font-size:14px; font-weight:600; padding:8px; border-radius:6px; text-align:center;">5</div>
              <div style="background:#1e293b; color:#e2e8f0; font-size:14px; font-weight:600; padding:8px; border-radius:6px; text-align:center;">6</div>
            </div>
          </div>

          <!-- Difference badge -->
          <div style="margin:0 12px 8px; background:rgba(239,68,68,0.1); border:1px solid #ef4444; border-radius:8px; padding:8px 12px; display:flex; align-items:center; gap:8px; flex-shrink:0;">
            <div style="font-size:14px;">⚠️</div>
            <div style="font-size:11px; color:#fca5a5; font-weight:600;">Difference: −3 adet tespit edildi → Executiveye bildir</div>
          </div>

          <div style="margin:0 12px; background:#059669; color:#fff; font-size:12px; font-weight:700; padding:10px; border-radius:8px; text-align:center; flex-shrink:0;">✓ Countı Kaydet</div>
        </div>

        <!-- ======= SCREEN 4: WASTE SORTING (8-11s) ======= -->
        <div class="wms-screen wms-s4">

          <!-- Header -->
          <div style="background:#7f1d1d; padding:10px 14px; display:flex; align-items:center; gap:8px; flex-shrink:0;">
            <div style="font-size:10px; color:#fca5a5;">← Back</div>
            <div style="flex:1; text-align:center;">
              <div style="font-size:12px; font-weight:700; color:#fff;">🗑️ Waste Sorting</div>
              <div style="font-size:10px; color:#fca5a5;">Expired product disposal</div>
            </div>
          </div>

          <!-- Item list to dispose -->
          <div style="flex:1; overflow-y:auto; padding:10px 12px; display:flex; flex-direction:column; gap:6px;">
            <div style="font-size:10px; font-weight:700; color:#fca5a5; margin-bottom:2px;">📋 Dispose Edilecek (12/12)</div>

            <!-- Item 1: confirmed -->
            <div style="background:rgba(239,68,68,0.1); border:1px solid #ef4444; border-radius:8px; padding:10px 12px; display:flex; align-items:center; gap:8px;">
              <div style="width:22px; height:22px; background:#dc2626; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:11px; color:#fff; flex-shrink:0;">✓</div>
              <div style="flex:1;">
                <div style="font-size:12px; font-weight:600; color:#e2e8f0;">Labne Cheese 400g</div>
                <div style="font-size:9px; color:#94a3b8;">A-02-14 · × 18 adet · SKT: 08.03</div>
              </div>
              <div style="font-size:9px; color:#fca5a5; font-weight:700;">ONAYLANDI</div>
            </div>

            <!-- Item 2: confirmed -->
            <div style="background:rgba(239,68,68,0.1); border:1px solid #ef4444; border-radius:8px; padding:10px 12px; display:flex; align-items:center; gap:8px;">
              <div style="width:22px; height:22px; background:#dc2626; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:11px; color:#fff; flex-shrink:0;">✓</div>
              <div style="flex:1;">
                <div style="font-size:12px; font-weight:600; color:#e2e8f0;">Fresh Meatballs 250g</div>
                <div style="font-size:9px; color:#94a3b8;">B-01-03 · × 6 adet · SKT: 10.03</div>
              </div>
              <div style="font-size:9px; color:#fca5a5; font-weight:700;">ONAYLANDI</div>
            </div>

            <!-- Item 3: pending action -->
            <div style="background:#1c0a0a; border:2px solid #dc2626; border-radius:8px; padding:10px 12px;">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:8px;">
                <div style="width:22px; height:22px; border:2px solid #dc2626; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:11px; color:#fca5a5; flex-shrink:0;">→</div>
                <div style="flex:1;">
                  <div style="font-size:12px; font-weight:700; color:#fff;">Monthran 500ml (× 24)</div>
                  <div style="font-size:9px; color:#94a3b8;">A-04-07 · SKT: 11.03.2026</div>
                </div>
              </div>
              <div style="display:flex; gap:6px;">
                <div style="flex:1; background:#7f1d1d; color:#fca5a5; font-size:11px; font-weight:700; padding:7px; border-radius:6px; text-align:center;">🗑 Dispose Et</div>
                <div style="flex:1; background:#1e293b; color:#94a3b8; font-size:11px; padding:7px; border-radius:6px; text-align:center;">Cancel</div>
              </div>
            </div>

          </div>

          <!-- Bottom: imha location -->
          <div style="background:#1e293b; border-top:1px solid #334155; padding:10px 14px; flex-shrink:0;">
            <div style="display:flex; align-items:center; gap:8px;">
              <div style="font-size:10px; color:#94a3b8;">Dispose lokasyonu: <strong style="color:#fca5a5;">Z-00 (Atık Zone)</strong></div>
              <div style="margin-left:auto; background:#dc2626; color:#fff; font-size:10px; font-weight:700; padding:5px 12px; border-radius:6px;">Donela</div>
            </div>
          </div>
        </div>

        <!-- ======= SCREEN 5: PRODUCT RECEIPT (11-15s) ======= -->
        <div class="wms-screen wms-s5">

          <!-- Header -->
          <div style="background:#1e3a5f; padding:10px 14px; display:flex; align-items:center; gap:8px; flex-shrink:0;">
            <div style="font-size:10px; color:#93c5fd;">← Back</div>
            <div style="flex:1; text-align:center;">
              <div style="font-size:12px; font-weight:700; color:#e2e8f0;">🚛 Inbound Receipt</div>
              <div style="font-size:10px; color:#93c5fd;">Invoice: FRT-2024-0312</div>
            </div>
            <div style="background:#3b82f6; color:#fff; font-size:9px; font-weight:700; padding:2px 7px; border-radius:10px;">ACTIVE</div>
          </div>

          <!-- Truck info -->
          <div style="margin:10px 12px 6px; background:#0c1a2e; border:1px solid #3b82f6; border-radius:10px; padding:10px 14px; display:flex; align-items:center; gap:10px; flex-shrink:0;">
            <div style="font-size:24px;">🚛</div>
            <div>
              <div style="font-size:12px; font-weight:700; color:#e2e8f0;">Truck Plate: 34 ABC 123</div>
              <div style="font-size:10px; color:#93c5fd;">Supplier: Global Food Corp.</div>
              <div style="font-size:10px; color:#94a3b8;">Expected: 47 SKUs · 12 pallets</div>
            </div>
          </div>

          <!-- Acceptance list -->
          <div style="flex:1; overflow-y:auto; padding:0 12px; display:flex; flex-direction:column; gap:6px;">
            <div style="font-size:10px; font-weight:700; color:#93c5fd; margin-bottom:2px;">📝 Receipt List</div>

            <div style="background:#0c1a2e; border:1px solid #1e3a5f; border-radius:8px; padding:10px 12px; display:flex; align-items:center; gap:8px;">
              <div style="width:22px; height:22px; background:#064e3b; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:11px; color:#34d399; flex-shrink:0;">✓</div>
              <div style="flex:1;">
                <div style="font-size:11px; font-weight:600; color:#e2e8f0;">Milk 1L (× 240 pcs)</div>
                <div style="font-size:9px; color:#94a3b8;">SKU-4421 · 3 cases accepted</div>
              </div>
              <div style="font-size:9px; color:#34d399; font-weight:600;">✓ Done</div>
            </div>

            <div style="background:#0c1a2e; border:1px solid #1e3a5f; border-radius:8px; padding:10px 12px; display:flex; align-items:center; gap:8px;">
              <div style="width:22px; height:22px; background:#064e3b; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:11px; color:#34d399; flex-shrink:0;">✓</div>
              <div style="flex:1;">
                <div style="font-size:11px; font-weight:600; color:#e2e8f0;">Yogurt 500g (× 120 adet)</div>
                <div style="font-size:9px; color:#94a3b8;">SKU-2287 · B-01 placed on shelf</div>
              </div>
              <div style="font-size:9px; color:#34d399; font-weight:600;">✓ Done</div>
            </div>

            <!-- Active item being checked -->
            <div style="background:#0c1a2e; border:2px solid #3b82f6; border-radius:8px; padding:10px 12px;">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:8px;">
                <div style="width:22px; height:22px; border:2px solid #3b82f6; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:11px; color:#93c5fd; flex-shrink:0;">→</div>
                <div style="flex:1;">
                  <div style="font-size:11px; font-weight:700; color:#fff;">Olive Oil 1L (bekl. 48)</div>
                  <div style="font-size:9px; color:#94a3b8;">SKU-0882 · Damaged package check</div>
                </div>
              </div>
              <div style="display:grid; grid-template-columns:1fr 1fr; gap:6px;">
                <div style="background:#0a2a4a; color:#93c5fd; font-size:11px; font-weight:700; padding:7px; border-radius:6px; text-align:center;">✓ Receipt Et</div>
                <div style="background:#350000; color:#fca5a5; font-size:11px; font-weight:600; padding:7px; border-radius:6px; text-align:center;">✗ Ret Et</div>
              </div>
            </div>
          </div>

          <div style="margin:8px 12px 10px; background:#3b82f6; color:#fff; font-size:11px; font-weight:700; padding:10px; border-radius:8px; text-align:center;">Confirm & Close Waybill</div>
        </div>

        <!-- ======= SCREEN 6: MISSING ITEM NOTIFICATION (15s+) ======= -->
        <div class="wms-screen wms-s6">

          <!-- Header -->
          <div style="background:#431a00; padding:10px 14px; display:flex; align-items:center; gap:8px; flex-shrink:0;">
            <div style="font-size:10px; color:#fcd34d;">← Back</div>
            <div style="flex:1; text-align:center;">
              <div style="font-size:12px; font-weight:700; color:#fff;">⚠️ Missing Item Notification</div>
              <div style="font-size:10px; color:#fcd34d;">#D-9923 · Selin M.</div>
            </div>
          </div>

          <!-- Form -->
          <div style="flex:1; overflow-y:auto; padding:10px 12px; display:flex; flex-direction:column; gap:8px;">

            <!-- Missing product info -->
            <div style="background:#1c1507; border:1px solid #f59e0b; border-radius:10px; padding:12px;">
              <div style="font-size:10px; color:#fcd34d; font-weight:600; margin-bottom:6px;">Missing Item</div>
              <div style="font-size:14px; font-weight:700; color:#fff; margin-bottom:4px;">Olive Oil 1L</div>
              <div style="font-size:10px; color:#94a3b8;">SKU-0882 · Order qty: 1 pc</div>
              <div style="font-size:10px; color:#94a3b8; margin-top:2px;">Shelf: C-01-09 → <span style="color:#ef4444; font-weight:600;">Stock: 0</span></div>
            </div>

            <!-- Reason selection -->
            <div>
              <div style="font-size:10px; font-weight:700; color:#fcd34d; margin-bottom:6px;">📋 Select Reason</div>
              <div style="display:flex; flex-direction:column; gap:4px;">
                <div style="background:#1e293b; border:1px solid #f59e0b; border-radius:6px; padding:8px 12px; font-size:11px; color:#fcd34d; font-weight:600;">✓ Out of Stock</div>
                <div style="background:#0f172a; border:1px solid #334155; border-radius:6px; padding:8px 12px; font-size:11px; color:#64748b;">Damaged Item</div>
                <div style="background:#0f172a; border:1px solid #334155; border-radius:6px; padding:8px 12px; font-size:11px; color:#64748b;">Expired Product</div>
              </div>
            </div>

            <!-- Getternative product -->
            <div style="background:#0c1a2e; border:1px solid #3b82f6; border-radius:10px; padding:12px;">
              <div style="font-size:10px; color:#93c5fd; font-weight:600; margin-bottom:6px;">🔄 Getternative Suggestion</div>
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:8px;">
                <div style="font-size:12px; font-weight:600; color:#e2e8f0; flex:1;">Premium Olive Oil 1L</div>
                <div style="font-size:10px; color:#94a3b8;">SKU-0884</div>
              </div>
              <div style="font-size:10px; color:#94a3b8; margin-bottom:8px;">Stock: 24 pcs · Shelf C-01-11 · same price</div>
              <div style="display:flex; gap:6px;">
                <div style="flex:2; background:#1e3a5f; color:#93c5fd; font-size:11px; font-weight:700; padding:7px; border-radius:6px; text-align:center;">↔ Suggest Substitute</div>
                <div style="flex:1; background:#1e293b; color:#94a3b8; font-size:11px; padding:7px; border-radius:6px; text-align:center;">Cancel</div>
              </div>
            </div>

            <!-- Send button -->
            <div style="background:#f59e0b; color:#0f172a; font-size:12px; font-weight:800; padding:11px; border-radius:8px; text-align:center;">📤 Notify Customer & Manager</div>

          </div>
        </div>

        <style>
          .wms-screen { position:absolute; top:33px; left:0; right:0; bottom:0; display:flex; flex-direction:column; overflow:hidden; }
          .wms-s1 { animation: wmsFadeOut 0.5s ease 2.5s forwards; }
          .wms-s2 { animation: wmsFadeIn 0.4s ease 2.5s both, wmsFadeOut 0.5s ease 5.5s forwards; }
          .wms-s3 { animation: wmsSlideIn 0.4s ease 5.5s both, wmsFadeOut 0.5s ease 9s forwards; }
          .wms-s4 { animation: wmsSlideRight 0.4s ease 9s both, wmsFadeOut 0.5s ease 13s forwards; }
          .wms-s5 { animation: wmsFadeIn 0.4s ease 13s both, wmsFadeOut 0.5s ease 17s forwards; }
          .wms-s6 { animation: wmsScaleIn 0.4s ease 17s both; }
          @keyframes wmsFadeOut { to { opacity:0; pointer-events:none; } }
          @keyframes wmsFadeIn { from { opacity:0; } to { opacity:1; } }
          @keyframes wmsSlideIn { from { transform:translateY(20px); opacity:0; } to { transform:translateY(0); opacity:1; } }
          @keyframes wmsSlideRight { from { transform:translateX(60px); opacity:0; } to { transform:translateX(0); opacity:1; } }
          @keyframes wmsScaleIn { from { transform:scale(0.96); opacity:0; } to { transform:scale(1); opacity:1; } }
        </style>
      </div>
    `
  },
  'proj-getir-courier': {
    device: 'mobile',
    brandColor: '#5d3ebc',
    html: `
      <div class="sim-mobile-layout" style="background:#0f172a; overflow:hidden;">

        <!-- STEP 1: NEW ORDER ALERT (0s-4s) -->
        <div style="position:absolute; inset:60px 0 0 0; background:#0f172a; padding:20px; z-index:40; display:flex; flex-direction:column; animation: simFadeOut 0.3s forwards 4s;">
          <div style="text-align:center; padding:20px 20px 10px;">
            <div style="width:70px; height:70px; background:#5d3ebc; border-radius:50%; margin:0 auto 16px; display:flex; align-items:center; justify-content:center; animation: simPulseG 1s ease infinite; font-size:28px;">🔔</div>
            <div style="color:#a78bfa; font-size:12px; font-weight:700; letter-spacing:2px; text-transform:uppercase; margin-bottom:8px;">New Order</div>
            <div style="color:#fff; font-size:22px; font-weight:800; margin-bottom:4px;">#G-29821</div>
            <div style="color:#94a3b8; font-size:14px; margin-bottom:16px;">Central — 0.9 km away</div>
          </div>
          <div class="sim-glass-panel anim-fade-in delay-1" style="padding:16px; margin-bottom:16px;">
            <div style="display:flex; justify-content:space-between; margin-bottom:8px;">
              <span style="color:#94a3b8; font-size:13px;">Customer</span>
              <span style="color:#fff; font-size:13px; font-weight:600;">Getex Y.</span>
            </div>
            <div style="display:flex; justify-content:space-between; margin-bottom:8px;">
              <span style="color:#94a3b8; font-size:13px;">Items</span>
              <span style="color:#fff; font-size:13px; font-weight:600;">3 items · €89</span>
            </div>
            <div style="display:flex; justify-content:space-between;">
              <span style="color:#94a3b8; font-size:13px;">SLA</span>
              <span style="color:#ef4444; font-size:13px; font-weight:700;">🔥 8 min</span>
            </div>
          </div>
          <div style="display:flex; gap:12px; margin-top:auto;">
            <button class="sim-m-btn" style="background:#334155; flex:1; margin:0;">Decline</button>
            <button class="sim-m-btn" id="sim-target-btn" style="background:#5d3ebc; flex:2; margin:0;">✓ Accept Order</button>
          </div>
        </div>

        <!-- STEP 2: MAP + ROUTE (4s-8.5s) -->
        <div style="position:absolute; inset:60px 0 0 0; background:#1e293b; z-index:30; opacity:0; animation: simFadeIn 0.3s forwards 4s, simFadeOut 0.3s forwards 8.5s;">
          <div style="position:absolute; inset:0; opacity:0.5; background-image:radial-gradient(#334155 1.5px, transparent 1.5px); background-size:24px 24px;"></div>
          <svg width="100%" height="100%" style="position:absolute; inset:0;">
            <path d="M50 380 C 80 310, 160 260, 200 180 T 280 60" fill="none" stroke="#5d3ebc" stroke-width="5" stroke-linecap="round" stroke-dasharray="600" stroke-dashoffset="600" style="animation: simDrawLine 2s ease forwards 4.5s;"/>
          </svg>
          <div style="position:absolute; bottom:105px; left:38px; width:18px; height:18px; background:#5d3ebc; border-radius:50%; border:3px solid #fff; box-shadow:0 0 12px #5d3ebc;"></div>
          <div style="position:absolute; top:50px; right:55px; width:18px; height:18px; background:#ef4444; border-radius:50%; border:3px solid #fff; box-shadow:0 0 12px #ef4444;"></div>
          <div style="position:absolute; bottom:0; left:0; right:0; background:#0f172a; padding:16px; border-top:1px solid #334155;">
            <div style="color:#a78bfa; font-size:11px; font-weight:700; letter-spacing:1px; margin-bottom:6px;">EN ROUTE TO CUSTOMER</div>
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <div>
                <div style="color:#fff; font-weight:700; font-size:16px;">3 min · 0.9 km</div>
                <div style="color:#64748b; font-size:12px;">Oxford St. No:42, Central</div>
              </div>
              <div style="background:#5d3ebc; color:#fff; padding:8px 14px; border-radius:10px; font-size:12px; font-weight:700;">Navigate</div>
            </div>
          </div>
        </div>

        <!-- STEP 3: DELIVERED (8.5s+) -->
        <div style="position:absolute; inset:60px 0 0 0; background:#0f172a; z-index:20; display:flex; flex-direction:column; align-items:center; justify-content:center; opacity:0; padding:30px; animation: simFadeIn 0.5s forwards 8.5s;">
          <div style="width:80px; height:80px; background:rgba(16,185,129,0.1); border-radius:50%; display:flex; align-items:center; justify-content:center; margin-bottom:20px; border:2px solid #10b981;">
            <span style="font-size:36px;">✓</span>
          </div>
          <div style="color:#10b981; font-size:20px; font-weight:800; margin-bottom:8px;">Delivered!</div>
          <div style="color:#94a3b8; font-size:14px; text-align:center; margin-bottom:28px;">Order #G-29821 completed<br>in 6:42 · SLA Met ✅</div>
          <div class="sim-glass-panel" style="width:100%; padding:16px;">
            <div style="display:flex; justify-content:space-between; margin-bottom:8px;">
              <span style="color:#94a3b8; font-size:13px;">Earnings</span>
              <span style="color:#10b981; font-size:14px; font-weight:700;">+€18.50</span>
            </div>
            <div style="display:flex; justify-content:space-between;">
              <span style="color:#94a3b8; font-size:13px;">Bonus (SLA)</span>
              <span style="color:#f59e0b; font-size:14px; font-weight:700;">+€5.00</span>
            </div>
          </div>
        </div>

        <style>
          @keyframes simPulseG { 0%,100%{box-shadow:0 0 0 0 rgba(93,62,188,0.5)} 50%{box-shadow:0 0 0 16px rgba(93,62,188,0)} }
          @keyframes simFadeIn { to { opacity:1; } }
          @keyframes simFadeOut { to { opacity:0; visibility:hidden; } }
          @keyframes simDrawLine { to { stroke-dashoffset:0; } }
        </style>
      </div>
    `
  },

  // ==========================================
  // FEEDAPP
  // ==========================================
  'proj-feedapp-admin': {
    device: 'desktop',
    brandColor: '#e94e1b',
    html: `
      <div class="sim-app-layout">
        <div class="sim-sidebar">
          <div class="sim-sidebar-logo" style="color:#e94e1b;">FeedApp Admin</div>
          <div class="sim-sidebar-item active"><div class="sim-sidebar-item-icon"></div> Campaigns</div>
          <div class="sim-sidebar-item"><div class="sim-sidebar-item-icon"></div> Vendors</div>
        </div>
        <div class="sim-main">
          <div class="sim-header"><h2>Campaign Manager: Summer Flash</h2></div>
          <div class="sim-content-pad">
            <div class="sim-metrics-grid anim-fade-in">
              <div class="sim-glass-panel" style="padding:20px;">
                <div class="sim-metric-lbl">Total Redemptions</div>
                <div class="sim-metric-val anim-swap-text" style="--new-text:'12,450'; color:#e94e1b;">12,400</div>
              </div>
              <div class="sim-glass-panel" style="padding:20px;">
                <div class="sim-metric-lbl">Budget Used</div>
                <div class="sim-metric-val">84%</div>
                <!-- Progress bar -->
                <div style="height:4px; background:rgba(255,255,255,0.1); margin-top:12px; border-radius:2px; overflow:hidden;">
                   <div class="anim-progress-bar" style="background:#e94e1b;"></div>
                </div>
              </div>
            </div>
            <div class="sim-glass-panel anim-slide-up delay-1" style="margin-top:20px; padding:24px;">
              <h3 style="margin-top:0;">Campaign Status</h3>
              <p style="color:#94a3b8; font-size:14px; margin-bottom:20px;">The algorithm has detected budget drain. Do you want to pause vendor auto-bidding?</p>
              <button class="sim-m-btn" id="sim-target-btn" style="width:auto; padding:10px 24px; background:#e94e1b; margin:0;">Pause Auto-Bidding</button>
            </div>
          </div>
        </div>
      </div>
    `
  },

  'proj-global-admin-web': {
    device: 'desktop',
    brandColor: '#2563eb',
    html: `
      <div class="sim-app-layout">
        <div class="sim-sidebar" style="background:#0f172a;">
          <div class="sim-sidebar-logo" style="color:#3b82f6;">Global Admin</div>
          <div class="sim-sidebar-item active">Dashboard</div>
          <div class="sim-sidebar-item">Infrastructure</div>
          <div class="sim-sidebar-item">Users</div>
          <div class="sim-sidebar-item">Settings</div>
        </div>
        <div class="sim-main">
          <div class="sim-header"><h2>Global Management Panel</h2></div>
          <div class="sim-content-pad">
            <div class="sim-metrics-grid">
              <div class="sim-glass-panel" style="padding:20px;">
                <div class="sim-metric-lbl">Active Regions</div>
                <div class="sim-metric-val">12</div>
              </div>
              <div class="sim-glass-panel" style="padding:20px;">
                <div class="sim-metric-lbl">Total Requests</div>
                <div class="sim-metric-val anim-swap-text" style="--new-text:'1.2M'; color:#3b82f6;">850K</div>
              </div>
              <div class="sim-glass-panel" style="padding:20px;">
                <div class="sim-metric-lbl">System Health</div>
                <div style="color:#10b981; font-weight:bold; font-size:24px;">99.9%</div>
              </div>
            </div>
            
            <div class="sim-glass-panel" style="margin-top:20px; padding:24px;">
              <h3 style="margin-top:0;">Regional Distribution</h3>
              <div style="height:200px; background:rgba(255,255,255,0.03); border-radius:12px; position:relative; overflow:hidden;">
                <!-- Map representation -->
                <div style="position:absolute; top:40px; left:60px; width:12px; height:12px; background:#3b82f6; border-radius:50%; box-shadow:0 0 10px #3b82f6; animation: simPulseGlobal 2s infinite;"></div>
                <div style="position:absolute; top:80px; left:180px; width:12px; height:12px; background:#3b82f6; border-radius:50%; box-shadow:0 0 10px #3b82f6; animation: simPulseGlobal 2s infinite 0.5s;"></div>
                <div style="position:absolute; top:120px; left:300px; width:12px; height:12px; background:#3b82f6; border-radius:50%; box-shadow:0 0 10px #3b82f6; animation: simPulseGlobal 2s infinite 1s;"></div>
                <div style="position:absolute; bottom:40px; right:80px; width:12px; height:12px; background:#3b82f6; border-radius:50%; box-shadow:0 0 10px #3b82f6; animation: simPulseGlobal 2s infinite 1.5s;"></div>
              </div>
            </div>
          </div>
        </div>
        <style>
          @keyframes simPulseGlobal { 0%,100%{box-shadow:0 0 0 0 rgba(59,130,246,0.5)} 50%{box-shadow:0 0 0 16px rgba(59,130,246,0)} }
        </style>
      </div>
    `
  },
  'proj-feedapp-vendor': {
    device: 'mobile',
    brandColor: '#e94e1b',
    html: `
  < div class="sim-mobile-layout bg-dark" >
        <div class="sim-m-d-header" style="padding-top:40px;">
           <div>
             <div style="color:#ff4b4b; font-size:14px;" data-sim-i18n="expat_welcome">Welcome to Germany</div>
             <div class="sim-m-d-title" data-sim-i18n="expat_greeting">Hello, Yunus!</div>
           </div>
           <div style="width:40px; height:40px; background:#1e293b; border-radius:50%; display:flex; align-items:center; justify-content:center;">🇩🇪</div>
        </div>
        
        <div class="sim-m-grid anim-fade-in delay-1">
          <div class="sim-m-card" style="align-items:center; text-align:center;">
             <div class="sim-m-card-icon" style="background:rgba(255,75,75,0.2); color:#ff4b4b;">👨‍⚕️</div>
             <span style="color:#fff;" data-sim-i18n="expat_cat_doctor">Find Doctors</span>
          </div>
          <div class="sim-m-card" style="align-items:center; text-align:center;">
             <div class="sim-m-card-icon" style="background:rgba(255,75,75,0.2); color:#ff4b4b;">🍽️</div>
             <span style="color:#fff;" data-sim-i18n="expat_cat_restaurant">Restaurants</span>
          </div>
        </div>
        
        <div style="padding:0 20px; margin-top:10px;">
          <h3 style="font-size:16px; color:#94a3b8; margin-bottom:12px;" data-sim-i18n="expat_list_title">Nearby Doctors</h3>
          <div class="sim-glass-panel anim-slide-up delay-2" style="padding:16px; margin-bottom:20px;">
            <div style="display:flex; justify-content:space-between; align-items:flex-start;">
              <div>
                <strong style="color:#fff; display:block; font-size:16px;" data-sim-i18n="expat_dr_name">Dr. Ahmet Yılmaz</strong>
                <span style="color:#94a3b8; font-size:13px;" data-sim-i18n="expat_dr_spec">General Practitioner</span>
                <div style="color:#f59e0b; font-size:12px; margin-top:4px;">★★★★★ <span style="color:#64748b;" data-sim-i18n="expat_dr_reviews">120 reviews</span></div>
              </div>
              <div style="background:rgba(255,75,75,0.1); color:#ff4b4b; padding:4px 8px; border-radius:8px; font-size:12px; font-weight:bold;">1.2 km</div>
            </div>
            <div style="background:rgba(255,255,255,0.05); padding:10px; border-radius:8px; margin-top:12px; font-size:12px; color:#cbd5e1; font-style:italic;" data-sim-i18n="expat_dr_quote">
              "Speaks Turkish, very helpful for expats!"
            </div>
            <button class="sim-m-btn anim-tap-sequence delay-3" id="sim-target-btn" data-sim-i18n="expat_btn_directions" style="background:#ff4b4b; width:100%; margin:12px 0 0 0;" onclick="document.getElementById('sim-expat-map').style.display='block'; this.style.display='none';">Get Directions</button>
            
            <!-- Hidden Map View -->
            <div id="sim-expat-map" style="display:none; margin-top:16px; height:150px; background:#1e293b; border-radius:12px; position:relative; overflow:hidden; border:1px solid #334155;">
               <div style="position:absolute; inset:0; opacity:0.3; background-image:radial-gradient(#334155 1.5px, transparent 1.5px); background-size:20px 20px;"></div>
               <svg style="position:absolute; inset:0; width:100%; height:100%;">
                 <path d="M 20 130 C 60 100, 100 80, 200 20" fill="none" stroke="#ff4b4b" stroke-width="4" stroke-dasharray="8,8" opacity="0.5" />
                 <path d="M 20 130 C 60 100, 100 80, 200 20" fill="none" stroke="#ff4b4b" stroke-width="4" style="stroke-dasharray: 400; stroke-dashoffset: 400; animation: simDrawLine 2s forwards;" />
               </svg>
               <div style="position:absolute; top:12px; right:12px; background:rgba(15,23,42,0.8); padding:4px 8px; border-radius:6px; font-size:11px; color:#fff; font-weight:bold;">12 min 🚶</div>
               <div style="position:absolute; top:10px; right:10px; background:#ef4444; width:12px; height:12px; border-radius:50%; box-shadow:0 0 10px #ef4444; border:2px solid #fff;"></div>
               <div style="position:absolute; bottom:20px; left:20px; width:16px; height:16px; background:#3b82f6; border-radius:50%; border:3px solid #fff; box-shadow:0 0 10px rgba(0,0,0,0.5); transform:translate(-50%,50%);"></div>
            </div>
          </div>
        </div>
      </div >
  `
  },
  'proj-feedapp-eco-web': {
    device: 'desktop',
    brandColor: '#e94e1b',
    html: `
  < div class="sim-app-layout layout-top" style = "background:#fff; color:#000;" >
        <div class="sim-header" style="background:#fff; border-bottom:1px solid #e2e8f0;">
          <h2 style="color:#e94e1b; font-weight:800; font-size:24px;">FeedApp</h2>
          <div class="sim-nav-links"><span style="color:#000;">Restaurants</span><span style="color:#000;">Groceries</span><span style="background:#e94e1b; color:#fff; padding:6px 16px; border-radius:20px; font-size:13px;">Cart (1)</span></div>
        </div>
        <div class="sim-content-pad" style="align-items:center;">
          <div class="anim-slide-up" style="width:100%; max-width:800px; height:200px; background:linear-gradient(135deg, #e94e1b, #fb923c); border-radius:16px; display:flex; align-items:center; justify-content:center; color:#fff; margin-bottom:32px;">
            <h1 style="font-size:36px; margin:0;">30% Off Selected Meals</h1>
          </div>
          
          <div style="display:flex; gap:20px; width:100%; max-width:800px;">
            <!-- Product Cards -->
            <div class="anim-fade-in delay-1" style="flex:1; border:1px solid #e2e8f0; border-radius:12px; overflow:hidden;">
               <div style="height:140px; background:#f1f5f9;"></div>
               <div style="padding:16px;">
                 <h4 style="margin:0 0 8px;">Burger Joint</h4>
                 <div style="color:#e94e1b; font-weight:bold;">$12.99 <span style="text-decoration:line-through; color:#94a3b8; font-size:12px;">$18.55</span></div>
                 <button class="sim-m-btn" id="sim-target-btn" style="background:#0f172a; padding:10px; margin-top:16px;">Add to Cart</button>
               </div>
            </div>
            <div class="anim-fade-in delay-2" style="flex:1; border:1px solid #e2e8f0; border-radius:12px; overflow:hidden;">
               <div style="height:140px; background:#f1f5f9;"></div>
               <div style="padding:16px;">
                 <h4 style="margin:0 0 8px;">Pizza Station</h4>
                 <div style="color:#0f172a; font-weight:bold;">$15.00</div>
                 <button class="sim-m-btn" style="background:#f8fafc; color:#0f172a; border:1px solid #e2e8f0; padding:10px; margin-top:16px;">Add to Cart</button>
               </div>
            </div>
          </div>
        </div>
      </div >
  `
  },
  'proj-feedapp-courier': {
    device: 'mobile',
    brandColor: '#e94e1b',
    html: `
  < div class="sim-mobile-layout" style = "background:#0f172a;" >
        <div class="sim-m-d-header">
           <div>
             <div style="color:#fb923c; font-weight:bold; font-size:14px; letter-spacing:1px; text-transform:uppercase;">Shift Started</div>
             <div class="sim-m-d-title" style="color:#fff;">Waiting...</div>
           </div>
        </div>
        
        <!--Radar Ping Animation-- >
        <div style="position:relative; height:200px; display:flex; align-items:center; justify-content:center; margin:40px 0;">
           <div class="anim-scale-in" style="width:60px; height:60px; background:#e94e1b; border-radius:50%; z-index:2; display:flex; align-items:center; justify-content:center;"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><path d="M12 22s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 8.2c0 7.3-8 11.8-8 11.8z"/><circle cx="12" cy="10" r="3"/></svg></div>
           <div style="position:absolute; width:150px; height:150px; border:2px solid #e94e1b; border-radius:50%; animation: ping 2s cubic-bezier(0, 0, 0.2, 1) infinite; opacity:0;"></div>
        </div>
        
        <style>@keyframes ping { 75%, 100% { transform: scale(2); opacity: 0; } }</style>
        
        <div class="anim-slide-up delay-1" style="padding:20px;">
           <div class="sim-glass-panel" style="padding:20px; text-align:center;">
             <p style="color:#cbd5e1; margin-top:0;">Algorithm is searching for the best route near your location.</p>
             <button class="sim-m-btn" id="sim-target-btn" style="background:#e94e1b; margin-bottom:0;">Go Offline</button>
           </div>
        </div>
      </div >
  `
  },

  // ==========================================
  // FREELANCE
  // ==========================================
  'proj-free-expat': {
    device: 'mobile',
    brandColor: '#ff4b4b',
    html: `
  < div class="sim-mobile-layout bg-dark" >
        <div class="sim-m-d-header" style="padding-top:40px;">
           <div>
             <div style="color:#ff4b4b; font-size:14px;" data-sim-i18n="expat_welcome">Welcome to Germany</div>
             <div class="sim-m-d-title" data-sim-i18n="expat_greeting">Hello, Yunus!</div>
           </div>
           <div style="width:40px; height:40px; background:#1e293b; border-radius:50%; display:flex; align-items:center; justify-content:center;">🇩🇪</div>
        </div>
        
        <div class="sim-m-grid anim-fade-in delay-1">
          <div class="sim-m-card" style="align-items:center; text-align:center;">
             <div class="sim-m-card-icon" style="background:rgba(255,75,75,0.2); color:#ff4b4b;">👨‍⚕️</div>
             <span style="color:#fff;" data-sim-i18n="expat_cat_doctor">Find Doctors</span>
          </div>
          <div class="sim-m-card" style="align-items:center; text-align:center;">
             <div class="sim-m-card-icon" style="background:rgba(255,75,75,0.2); color:#ff4b4b;">🍽️</div>
             <span style="color:#fff;" data-sim-i18n="expat_cat_restaurant">Restaurants</span>
          </div>
        </div>
        
        <div style="padding:0 20px; margin-top:10px;">
          <h3 style="font-size:16px; color:#94a3b8; margin-bottom:12px;" data-sim-i18n="expat_list_title">Nearby Doctors</h3>
          <div class="sim-glass-panel anim-slide-up delay-2" style="padding:16px; margin-bottom:20px;">
            <div style="display:flex; justify-content:space-between; align-items:flex-start;">
              <div>
                <strong style="color:#fff; display:block; font-size:16px;" data-sim-i18n="expat_dr_name">Dr. Ahmet Yılmaz</strong>
                <span style="color:#94a3b8; font-size:13px;" data-sim-i18n="expat_dr_spec">General Practitioner</span>
                <div style="color:#f59e0b; font-size:12px; margin-top:4px;">★★★★★ <span style="color:#64748b;" data-sim-i18n="expat_dr_reviews">120 reviews</span></div>
              </div>
              <div style="background:rgba(255,75,75,0.1); color:#ff4b4b; padding:4px 8px; border-radius:8px; font-size:12px; font-weight:bold;">1.2 km</div>
            </div>
            <div style="background:rgba(255,255,255,0.05); padding:10px; border-radius:8px; margin-top:12px; font-size:12px; color:#cbd5e1; font-style:italic;" data-sim-i18n="expat_dr_quote">
              "Speaks Turkish, very helpful for expats!"
            </div>
            <button class="sim-m-btn anim-tap-sequence delay-3" id="sim-target-btn" data-sim-i18n="expat_btn_directions" style="background:#ff4b4b; width:100%; margin:12px 0 0 0;" onclick="document.getElementById('sim-expat-map').style.display='block'; this.style.display='none';">Get Directions</button>
            
            <!-- Hidden Map View -->
            <div id="sim-expat-map" style="display:none; margin-top:16px; height:150px; background:#1e293b; border-radius:12px; position:relative; overflow:hidden; border:1px solid #334155;">
               <div style="position:absolute; inset:0; opacity:0.3; background-image:radial-gradient(#334155 1.5px, transparent 1.5px); background-size:20px 20px;"></div>
               <svg style="position:absolute; inset:0; width:100%; height:100%;">
                 <path d="M 20 130 C 60 100, 100 80, 200 20" fill="none" stroke="#ff4b4b" stroke-width="4" stroke-dasharray="8,8" opacity="0.5" />
                 <path d="M 20 130 C 60 100, 100 80, 200 20" fill="none" stroke="#ff4b4b" stroke-width="4" style="stroke-dasharray: 400; stroke-dashoffset: 400; animation: simDrawLine 2s forwards;" />
               </svg>
               <div style="position:absolute; top:12px; right:12px; background:rgba(15,23,42,0.8); padding:4px 8px; border-radius:6px; font-size:11px; color:#fff; font-weight:bold;">12 min 🚶</div>
               <div style="position:absolute; top:10px; right:10px; background:#ef4444; width:12px; height:12px; border-radius:50%; box-shadow:0 0 10px #ef4444; border:2px solid #fff;"></div>
               <div style="position:absolute; bottom:20px; left:20px; width:16px; height:16px; background:#3b82f6; border-radius:50%; border:3px solid #fff; box-shadow:0 0 10px rgba(0,0,0,0.5); transform:translate(-50%,50%);"></div>
            </div>
          </div>
        </div>
      </div >
  `
  },
  'proj-free-nav': {
    device: 'mobile',
    brandColor: '#10b981',
    html: `
  < div class="sim-mobile-layout" style = "padding-top:0; background:#0f172a; overflow:hidden;" >
        
        < !--STEP 1: VEHICLE PROFILE(0s - 3s)-- >
        <div class="anim-fade-out-step" style="position:absolute; inset:60px 0 0 0; background:#1e293b; padding:20px; z-index:40; display:flex; flex-direction:column;">
           <h3 data-sim-i18n="nav_step1" style="color:#fff; margin-bottom:20px; font-size:20px;">Vehicle Profile</h3>
           
           <div class="sim-glass-panel" style="padding:16px; margin-bottom:16px; display:flex; align-items:center; gap:16px;">
              <div style="width:50px; height:50px; background:rgba(16,185,129,0.2); border-radius:12px; display:flex; align-items:center; justify-content:center; font-size:24px;">🚛</div>
              <div>
                 <div data-sim-i18n="nav_type" style="color:#94a3b8; font-size:12px; margin-bottom:4px;">Vehicle Type</div>
                 <div data-sim-i18n="nav_truck" style="color:#fff; font-size:16px; font-weight:bold;">Heavy Truck</div>
              </div>
           </div>
           
           <div class="sim-glass-panel" style="padding:16px; margin-bottom:16px;">
              <div data-sim-i18n="nav_dims" style="color:#94a3b8; font-size:12px; margin-bottom:12px;">Dimensions</div>
              <div style="display:flex; gap:12px;">
                 <div data-sim-i18n="nav_height" style="flex:1; background:#0f172a; padding:10px; border-radius:8px; text-align:center; color:#fff; font-size:14px; border:1px solid #334155;">Height: 4.0m</div>
                 <div data-sim-i18n="nav_weight" style="flex:1; background:#0f172a; padding:10px; border-radius:8px; text-align:center; color:#fff; font-size:14px; border:1px solid #334155;">Weight: 18t</div>
              </div>
           </div>
           
           <div style="margin-top:auto;">
             <button class="sim-m-btn" style="background:#10b981; width:100%;">Next</button>
           </div>
        </div>

        <!--STEP 2: ROUTE PREFERENCES(3s - 6s)-- >
        <div class="anim-slide-up-step2 anim-fade-out-step2" style="position:absolute; inset:60px 0 0 0; background:#1e293b; padding:20px; z-index:30; display:flex; flex-direction:column;">
           <h3 data-sim-i18n="nav_step2" style="color:#fff; margin-bottom:20px; font-size:20px;">Route Preferences</h3>
           
           <div class="sim-glass-panel" style="padding:20px; margin-bottom:24px; border-color:#f59e0b;">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
                <p data-sim-i18n="nav_toll_budget" style="color:#fff; font-weight:bold; margin:0;">Max Toll Budget</p>
                <div style="background:#f59e0b; color:#fff; padding:4px 12px; border-radius:20px; font-weight:bold;">€15.00</div>
              </div>
              <div style="width:100%; height:6px; background:#0f172a; border-radius:3px; position:relative;">
                 <div style="position:absolute; left:0; top:0; height:100%; width:60%; background:#f59e0b; border-radius:3px;"></div>
                 <div style="position:absolute; left:60%; top:-6px; width:18px; height:18px; background:#fff; border-radius:50%; box-shadow:0 2px 5px rgba(0,0,0,0.5); transform:translateX(-50%);"></div>
              </div>
              <div style="display:flex; justify-content:space-between; margin-top:12px;">
                 <span style="color:#64748b; font-size:12px;">€0</span>
                 <span style="color:#64748b; font-size:12px;">€50+</span>
              </div>
           </div>
           
           <div style="margin-top:auto;">
             <button class="sim-m-btn" data-sim-i18n="nav_calc_btn" style="background:#10b981; width:100%;">Calculate Route</button>
           </div>
        </div>

        <!--STEP 3: CALCULATING(6s - 8s)-- >
        <div class="anim-fade-in-step3 anim-fade-out-step-final" style="position:absolute; inset:60px 0 0 0; background:#0f172a; z-index:20; display:flex; flex-direction:column; align-items:center; justify-content:center;">
           <div style="width:60px; height:60px; border:4px solid #1e293b; border-top:4px solid #10b981; border-radius:50%; animation: simSpin 1s linear infinite; margin-bottom:20px;"></div>
           <strong data-sim-i18n="nav_calculating" style="color:#10b981; font-size:16px;">Finding Optimal Route...</strong>
           <div style="color:#64748b; font-size:13px; margin-top:8px;">Applying bridge restrictions & toll caps</div>
        </div>

        <!--STEP 4: OPTIMAL ROUTE RESULT(8s +)-- >
        <div class="sim-map-container" style="position:absolute; inset:60px 0 0 0; background:#1e293b; z-index:10;">
           <div style="position:absolute; inset:0; opacity:0.6; background-image:radial-gradient(#334155 1.5px, transparent 1.5px); background-size:30px 30px;"></div>
           
           <!-- Simulated Map Route -->
           <svg width="100%" height="100%" style="position:absolute; inset:0;">
             <path d="M50 350 Q 120 250 200 150 T 300 50" fill="none" stroke="#334155" stroke-width="8" stroke-dasharray="10,10" opacity="0.5" />
             <path d="M50 350 Q 150 300 200 150 T 300 100" fill="none" class="sim-map-line" stroke="#10b981" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" />
           </svg>
           
           <!-- Moving Truck Icon -->
           <div class="sim-map-icon" style="position:absolute; top:200px; left:180px; width:40px; height:40px; background:#1e293b; border-radius:50%; border:3px solid #10b981; display:flex; align-items:center; justify-content:center; box-shadow:0 5px 15px rgba(16,185,129,0.3);">
             <span style="font-size:16px;">🚚</span>
           </div>
           
           <div class="sim-map-slide-up" style="position:absolute; bottom:20px; left:20px; right:20px; background:#0f172a; padding:20px; border-radius:16px; box-shadow:0 10px 30px rgba(0,0,0,0.5); border-top:4px solid #10b981;">
              <h3 data-sim-i18n="nav_result_title" style="color:#fff; margin:0 0 16px 0; font-size:18px;">Optimal Route Found</h3>
              
              <div style="display:flex; justify-content:space-between; margin-bottom:20px;">
                 <div>
                   <div style="color:#94a3b8; font-size:12px; margin-bottom:4px;">Via A4 & E45</div>
                   <strong style="color:#10b981; font-size:24px;">4h 15m</strong>
                   <span style="color:#e2e8f0; font-size:14px; margin-left:8px;">(320 km)</span>
                 </div>
                 <div style="text-align:right;">
                   <div style="color:#94a3b8; font-size:12px; margin-bottom:4px;">Total Savings: €6</div>
                   <div data-sim-i18n="nav_toll_cost" style="background:rgba(245,158,11,0.2); color:#f59e0b; padding:4px 10px; border-radius:8px; font-weight:bold; font-size:14px; display:inline-block;">Toll Cost: €12.50</div>
                 </div>
              </div>
              
              <button id="sim-target-btn" class="sim-m-btn anim-tap-sequence" style="background:#10b981; width:100%; margin:0;" onclick="this.innerHTML='<span style=\'font-size:20px;\'>✓</span>';"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" style="margin-right:8px; vertical-align:middle;"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg> Start Navigation</button>
           </div>
        </div>
        
        <style>
          .anim-fade-in-step3 { opacity: 0; animation: simFadeIn 0.3s forwards 6s; }
          .anim-fade-out-step-final { animation: simFadeOut 0.3s forwards 8s; }
          .sim-map-container { opacity: 0; animation: simFadeIn 0.5s forwards 8s; }
          .sim-map-slide-up { opacity: 0; transform:translateY(20px); animation: simSlideUp 0.5s ease forwards 8.5s; }
          .sim-map-line { stroke-dasharray: 1000; stroke-dashoffset: 1000; animation: simDrawLine 2s ease forwards 8.2s; }
          .sim-map-icon { opacity: 0; transform:translate(-50%, -50%) scale(0); animation: simScaleIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards 8.5s; }
          
          @keyframes simFadeIn { to { opacity: 1; } }
          @keyframes simFadeOut { to { opacity: 0; visibility: hidden; } }
          @keyframes simSlideUp { to { opacity: 1; transform:translateY(0); } }
          @keyframes simDrawLine { to { stroke-dashoffset: 0; } }
          @keyframes simScaleIn { to { opacity: 1; transform:translate(-50%, -50%) scale(1); } }
          @keyframes simSpin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        </style>
      </div >
  `
  },
  'proj-free-lang': {
    device: 'desktop',
    brandColor: '#f59e0b',
    html: `
  < div class="sim-app-layout layout-top" style = "background:#fff; color:#0f172a;" >
        <div class="sim-header" style="background:#fff; border-bottom:1px solid #e2e8f0;">
          <h2 style="color:#f59e0b; font-weight:800; font-size:22px;">deutschtalk.cafe</h2>
          <div class="sim-nav-links"><span style="color:#000;">Tutors</span><span style="color:#000;">Classes</span><span style="background:#0f172a; color:#fff; padding:6px 16px; border-radius:6px; font-size:13px;">Login</span></div>
        </div>
        <div class="sim-content-pad" style="align-items:center;">
          <div class="anim-fade-in" style="width:100%; max-width:800px; text-align:center; padding:40px 0;">
            <h1 style="font-size:48px; margin:0 0 16px;">Master German Faster</h1>
            <p style="font-size:18px; color:#64748b; max-width:500px; margin:0 auto 32px;">Practice 1-on-1 with native certified tutors.</p>
            <button class="sim-m-btn" id="sim-target-btn" style="background:#f59e0b; color:#fff; width:200px; margin:0 auto;">Book Trial Class</button>
          </div>
          
          <div class="anim-slide-up delay-1" style="width:100%; max-width:800px; padding-top:20px;">
             <h3 style="margin-bottom:16px;">Available Tutors</h3>
             <div style="display:flex; gap:16px;">
               <div style="flex:1; border:1px solid #e2e8f0; border-radius:12px; padding:16px; display:flex; align-items:center; gap:16px;">
                 <div style="width:60px; height:60px; background:#f1f5f9; border-radius:50%;"></div>
                 <div>
                   <strong style="display:block; font-size:16px;">Julia S.</strong>
                   <span style="color:#64748b; font-size:13px;">Native • A1-C1</span>
                 </div>
               </div>
               <div style="flex:1; border:1px solid #e2e8f0; border-radius:12px; padding:16px; display:flex; align-items:center; gap:16px;">
                 <div style="width:60px; height:60px; background:#f1f5f9; border-radius:50%;"></div>
                 <div>
                   <strong style="display:block; font-size:16px;">Max M.</strong>
                   <span style="color:#64748b; font-size:13px;">Native • B2-C1</span>
                 </div>
               </div>
             </div>
          </div>
        </div>
      </div >
  `
  },
  'proj-free-logistics': {
    device: 'desktop',
    brandColor: '#3b82f6',
    html: `
  < div class="sim-app-layout" >
        <div class="sim-sidebar">
          <div class="sim-sidebar-logo" style="color:#3b82f6;">LogiFlow B2B</div>
          <div class="sim-sidebar-item"><div class="sim-sidebar-item-icon"></div> Dashboard</div>
          <div class="sim-sidebar-item active"><div class="sim-sidebar-item-icon"></div> Live Tracking</div>
          <div class="sim-sidebar-item"><div class="sim-sidebar-item-icon"></div> Fleet</div>
        </div>
        <div class="sim-main">
          <div class="sim-header"><h2>Live Fleet Tracking</h2></div>
          <div class="sim-content-pad">
            <div class="sim-glass-panel anim-fade-in" style="height:400px; background:#1e293b; position:relative; overflow:hidden; border-radius:16px;">
              <div style="position:absolute; width:100%; height:100%; background:linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px); background-size:30px 30px;"></div>
              
              <!-- Map routes and dots -->
              <div style="position:absolute; top:40%; left:20%; width:30%; height:2px; background:rgba(59,130,246,0.5); transform:rotate(15deg);"></div>
              <div class="anim-move-vehicle" style="position:absolute; width:16px; height:16px; background:#3b82f6; border-radius:50%; box-shadow: 0 0 10px #3b82f6;"></div>
              
              <!-- Info Card -->
              <div class="sim-glass-panel anim-drop-down delay-2" style="position:absolute; top:20px; left:20px; width:250px; padding:20px;">
                <h3 style="margin:0 0 10px; font-size:16px;">Truck #TX-82</h3>
                <div style="display:flex; justify-content:space-between; margin-bottom:8px; font-size:13px;">
                  <span style="color:#94a3b8;">Driver:</span><span style="color:#fff;">Hasan K.</span>
                </div>
                <div style="display:flex; justify-content:space-between; margin-bottom:16px; font-size:13px;">
                  <span style="color:#94a3b8;">Status:</span><span style="color:#34d399;">On Route</span>
                </div>
                <button class="sim-m-btn" id="sim-target-btn" style="background:#3b82f6; padding:8px; margin:0;">Contact Driver</button>
              </div>
            </div>
          </div>
        </div>
      </div >
  `
  }
};

let simTimeoutId = null;

function openSimulation(simId) {
  const data = simData[simId];
  if (!data) return;

  const modal = document.getElementById('sim-modal');
  const container = document.getElementById('sim-container');
  if (!modal || !container) return;

  // Clear previous state and timers
  container.innerHTML = '';
  if (simTimeoutId) clearTimeout(simTimeoutId);

  // Build Device Frame
  const frame = document.createElement('div');
  frame.style.setProperty('--brand', data.brandColor);
  frame.style.setProperty('--brand-rgb', hexToRgb(data.brandColor));

  // Device Hardware specifics
  if (data.device === 'mobile') {
    frame.className = 'sim-mobile';
    frame.innerHTML = '<div class="sim-notch"></div><div class="sim-screen" id="sim-screen"></div><div class="sim-home-btn"></div>';
  } else {
    frame.className = 'sim-desktop';
    frame.innerHTML = '<div class="sim-browser-bar"><span class="mac-btn close"></span><span class="mac-btn min"></span><span class="mac-btn max"></span><div class="sim-url">app.product.com</div></div><div class="sim-screen" id="sim-screen"></div>';
  }

  container.appendChild(frame);

  // Render HTML inside screen (lang-aware if html is a function)
  const screen = document.getElementById('sim-screen');
  const lang = (typeof currentLang !== 'undefined') ? currentLang : 'en';
  // Simulations are always in English regardless of page language
  screen.innerHTML = typeof data.html === 'function' ? data.html('en') : data.html;

  // Apply simulation translations (always English)
  applySimTranslations('en');

  // Apply Automated Process Animation
  applyAutomatedProcess(data.device, frame);

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeSimulation() {
  const modal = document.getElementById('sim-modal');
  if (modal) modal.classList.remove('active');
  document.body.style.overflow = '';

  // Clear HTML after transition finishes to restart animations next time
  setTimeout(() => {
    const container = document.getElementById('sim-container');
    if (container) container.innerHTML = '';
    if (simTimeoutId) clearTimeout(simTimeoutId);
  }, 300);
}

// Global window listener mapped in script.js (or globally)
function setupModalListener() {
  window.addEventListener('click', (e) => {
    const modal = document.getElementById('sim-modal');
    const closeBtn = document.querySelector('.sim-close-btn');

    // Close if clicking the backdrop or the close button
    if (e.target === modal || (closeBtn && closeBtn.contains(e.target))) {
      closeSimulation();
    }
  });
}
setupModalListener(); // Auto-setup

// The Engine: Mocks a user interacting with the UI
function applyAutomatedProcess(device, frame) {
  const targetBtn = frame.querySelector('#sim-target-btn');

  if (device === 'desktop') {
    const cursor = document.createElement('div');
    cursor.className = 'sim-cursor anim-click-sequence';
    frame.appendChild(cursor);

    // Mock button click effect at halfway point of cursor animation (~2s)
    if (targetBtn) {
      simTimeoutId = setTimeout(() => {
        targetBtn.style.opacity = '0.7';
        setTimeout(() => targetBtn.style.opacity = '1', 200);
      }, 2000);
    }
  } else {
    const tap = document.createElement('div');
    tap.className = 'sim-tap anim-tap-sequence';

    // Position tap roughly where the bottom action button is in mobile
    tap.style.bottom = '40px';
    tap.style.left = '50%';
    tap.style.marginLeft = '-20px';
    frame.appendChild(tap);

    if (targetBtn) {
      simTimeoutId = setTimeout(() => {
        targetBtn.style.opacity = '0.7';
        setTimeout(() => targetBtn.style.opacity = '1', 200);
      }, 2240); // 56% of 4s
    }
  }
}

// Helper to pass CSS vars
function hexToRgb(hex) {
  let result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ?
    parseInt(result[1], 16) + ', ' + parseInt(result[2], 16) + ', ' + parseInt(result[3], 16) : null;
}
