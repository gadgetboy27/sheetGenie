export interface SheetData {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface ProcessingState {
  status: 'idle' | 'processing' | 'complete' | 'error';
  message?: string;
}

export const SAMPLE_DATA = `The following solar inverters have support.
Vendor	Product Name	phases	Supported	Notes	Battery voltage
Afore	Afore AF17K-THA 230V	3	✅	Good option for Norway IT	150–800V
Canadian Solar	CSI-TE & CSI-HE & CSI-BHE Series		⚠️	Untested, works with HVS / HVM	
Deye	SUN-(5-20)K-SG01HP3-EU-AM2	3	✅ ( ⭐⭐⭐ )		Requires precharge
Deye	SUN-(29.9-50)K-SG01HP3-EU-BM3	3	✅ ( ⭐⭐⭐ )	Both BYD_CAN and PYLON_CAN work	Requires precharge
Ferroamp	EnergyHub	3	✅ ( ⭐⭐ )		174-432V
FoxESS	FoxESS H1/AC1	1	✅ ( ⭐⭐ )	Cannot co-exist on EV battery CAN channel. Needs its own CAN channel!	80-480V
FoxESS	FoxESS H3/AC3	3	✅ ( ⭐⭐ )	Cannot co-exist on EV battery CAN channel. Needs its own CAN channel!	180-600V
Fronius	Primo Gen24 Plus	1	✅ ( ⭐⭐⭐ )		150-455V (Precharge inside inverter)
Fronius	Symo Gen24 Plus	3	✅ ( ⭐⭐⭐ )		160-531V (Precharge inside inverter)
GoodWe	ET hybrid solar	3	✅ ( ⭐⭐⭐ )		
GoodWe	BT AC battery inverter	3	✅ ( ⭐⭐⭐ )		
Growatt WIT	WIT 50-100K-HU/AU		⚠️ ⚡	Testing ongoing!	
Huawei	SUN2000		❌ Requires DC/DC converter, NOT supported		
Maple Leaf Northern Fox	H1-H3-AC1-KH	1/3	✅ ( ⭐⭐ )	Rebranded FoxESS inverter	150-850V
Solis	RHI-3P(5-10)K-HVES-5G	3	✅ ( ⭐⭐⭐ ) / S6-EH3P-(5-10.0K)-H-EU		300-950V
Sungrow	SH5.0/6.0/8.0/10RT	3	✅ ( ⭐⭐ )	Some AU models not supported	150-600V
Tesla	Model 3 & Y (all sizes)	All	✅ ( ⭐ )	280-400V	Note, balancing only when contactors are opened!
Volvo	XC40/C40	69/78/82	✅ ( ⭐⭐ )	290-450V`;