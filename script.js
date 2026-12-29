// --- DATA ---

const ITEMS_SATUAN = [
  {id:'i001',name:'Tenda 2 Layer 4-5P Tendaki Borneo Black',price:45000,cat:'Tenda',desc:'Kapasitas 4-5 orang',img:"Foto Item/01_Tenda_Flysheet/Tenda 2 Layer (4-5P) Tendaki Borneo Black 4-5 Orang.jpg"},
  {id:'i002',name:'Tenda 2 Layer 4-5P Tendaki Borneo Brown',price:45000,cat:'Tenda',desc:'Kapasitas 4-5 orang',img:"Foto Item/01_Tenda_Flysheet/Tenda 2 Layer (4-5P) Tendaki Borneo Brown 4-5 Orang.jpg"},
  {id:'i003',name:'Tenda 2 Layer 4-5P Tendaki Borneo White Pro',price:45000,cat:'Tenda',desc:'Kapasitas 4-5 orang',img:"Foto Item/01_Tenda_Flysheet/Tenda 2 Layer (4-5P) Tendaki Borneo White Pro 4-5 Orang.jpg"},
  {id:'i004',name:'Tenda 2 Layer 4-5P Tendaki Borneo Black Pro',price:45000,cat:'Tenda',desc:'Kapasitas 4-5 orang',img:"Foto Item/01_Tenda_Flysheet/Tenda 2 Layer (4-5P) Tendaki Borneo Black Pro 4-5 Orang.jpg"},
  {id:'i005',name:'Tenda 2 Layer 3-4P Wildshell Rote',price:40000,cat:'Tenda',desc:'Kapasitas 3-4 orang',img:"Foto Item/01_Tenda_Flysheet/Tenda Lightweight 3-4P Wildshell Rote Double Layer.jpg"},
  {id:'i006',name:'Tenda 2 Layer 2P Quechua MH100',price:30000,cat:'Tenda',desc:'Kapasitas 2 orang',img:"Foto Item/01_Tenda_Flysheet/Tenda 2 Layer 2P Quechua MH100 - Tendaki 2P.jpg"},

  {id:'i007',name:'Carrier Toba 60L',price:25000,cat:'Carrier / Tas',desc:'Keril Arei Toba 60L',img:"Foto Item/02_Carrier/Carrier Toba 60L Keril Arei Toba 60L.jpg"},
  {id:'i008',name:'Carrier Sigma AG 60L',price:25000,cat:'Carrier / Tas',desc:'Keril Monte Sigma AG Pro 60L',img:"Foto Item/02_Carrier/Carrier Sigma AG 60L Keril Monte Sigma AG Pro 60L.jpg"},
  {id:'i009',name:'Carrier Python 60L',price:25000,cat:'Carrier / Tas',desc:'Keril Reptil Python 60L',img:"Foto Item/02_Carrier/Carrier Python 60L Keril Reptil Python 60L.jpg"},
  {id:'i010',name:'Carrier Horus 40L',price:20000,cat:'Carrier / Tas',desc:'Keril Zarventure Horus 40L',img:"Foto Item/02_Carrier/Carrier Horus 40L Keril Zarventure Horus 40L.jpg"},
  {id:'i011',name:'Carrier Bunglon 45L',price:20000,cat:'Carrier / Tas',desc:'Keril Reptil Bunglon 45L',img:"Foto Item/02_Carrier/Carrier Bunglon 45L Keril Reptil Bunglon 45L.jpg"},
  {id:'i012',name:'Carrier Alpine 48L',price:25000,cat:'Carrier / Tas',desc:'Keril Monte Alpine Trail Red 48L',img:"Foto Item/02_Carrier/Carrier Alpine 48L Keril Monte Alpine Trail Red 48L.jpg"},
  {id:'i013',name:'Semi Carrier Taipan 25L',price:20000,cat:'Carrier / Tas',desc:'Semi keril kapasitas 25L',img:"Foto Item/02_Carrier/Semi Carrier Taipan Semi Keril Taipan 25L.jpg"},

  {id:'i014',name:'Hydropack Speed Trail 12L',price:15000,cat:'Hydropack / Daypack',desc:'Kapasitas 12L',img:"Foto Item/04_Hydropack/Hydropack Speed Trail Monte Grey 12L.jpg"},
  {id:'i015',name:'Hydropack Vertical Trail 12L',price:20000,cat:'Hydropack / Daypack',desc:'Kapasitas 12L',img:"Foto Item/04_Hydropack/Hydropack Vertical Trail Monte Black 12L.jpg"},
  {id:'i016',name:'Hydropack Zoya 10L',price:15000,cat:'Hydropack / Daypack',desc:'Kapasitas 10L',img:"Foto Item/04_Hydropack/Hydropack Zoya Bogaboo Zoya Army 10L.jpg"},
  {id:'i017',name:'Hydropack Penak Black 10L',price:15000,cat:'Hydropack / Daypack',desc:'Kapasitas 10L',img:"Foto Item/04_Hydropack/Hydropack Penak Penak Black 10L.jpg"},
  {id:'i018',name:'Hydropack Noma White 10L',price:20000,cat:'Hydropack / Daypack',desc:'Kapasitas 10L',img:"Foto Item/04_Hydropack/Hydropack Noma Carumby Noma White 10L.jpg"},
  {id:'i019',name:'Hydropack Arvensis Grey 10L',price:20000,cat:'Hydropack / Daypack',desc:'Kapasitas 10L',img:"Foto Item/04_Hydropack/Hydropack Arvensis Greenforest Grey 10L.jpg"},
  {id:'i020',name:'Hydropack Wildshell Evo White 10L',price:20000,cat:'Hydropack / Daypack',desc:'Kapasitas 10L',img:"Foto Item/04_Hydropack/Hydropack Wildshell Evo White 10L.jpg"},
  {id:'i021',name:'Hydropack Wildshell Evo Pink 10L',price:20000,cat:'Hydropack / Daypack',desc:'Kapasitas 10L',img:"Foto Item/04_Hydropack/Hydropack Wildshell Evo Pink 10L.jpg"},
  {id:'i022',name:'Hydropack Quebec Consina 10L',price:20000,cat:'Hydropack / Daypack',desc:'Kapasitas 10L',img:"Foto Item/04_Hydropack/Hydropack Quebec Consina Black 10L.jpg"},
  {id:'i023',name:'Hydropack Alpha Black 10L',price:15000,cat:'Hydropack / Daypack',desc:'Kapasitas 10L',img:"Foto Item/04_Hydropack/Hydropack Alpha Monte Alpha Black 10L.jpg"},
  {id:'i024',name:'Hydropack Alpha White 10L',price:20000,cat:'Hydropack / Daypack',desc:'Kapasitas 10L',img:"Foto Item/04_Hydropack/Hydropack Alpha Monte Alpha White 10L.jpg"},
  {id:'i025',name:'Hydropack Kilimanjaro Grey 10L',price:15000,cat:'Hydropack / Daypack',desc:'Kapasitas 10L',img:"Foto Item/04_Hydropack/Hydropack Kilimanjaro Usagi Grey 10L.jpg"},
  {id:'i026',name:'Daypack Quechua 10L',price:10000,cat:'Hydropack / Daypack',desc:'Kapasitas 7L-10L',img:"Foto Item/03_Daypack/Daypack Quechua 10L Black 10L.jpg"},
  {id:'i027',name:'Daypack Mochila',price:15000,cat:'Hydropack / Daypack',desc:'',img:"Foto Item/03_Daypack/Daypack Arei Mochila Black 10L.jpg"},
  {id:'i028',name:'Daypack Antarestar',price:15000,cat:'Hydropack / Daypack',desc:'',img:"Foto Item/03_Daypack/Daypack Antarestar 22L Cartenz Army 22L.jpg"},
  {id:'i029',name:'Daypack Aka Adventure Grey 18L',price:15000,cat:'Hydropack / Daypack',desc:'Grey 18L',img:"Foto Item/03_Daypack/Daypack AKA Adventure Daypack Grey 18L.jpg"},
  {id:'i030',name:'Daypack Sapala no Mi Pink 15L',price:15000,cat:'Hydropack / Daypack',desc:'Pink 15L',img:"Foto Item/03_Daypack/Daypack Sapala 15L Sapala no Mi Pink 15L.jpg"},

  {id:'i031',name:'Gorpcore Credifox',price:15000,cat:'Jaket / Gorpcore',desc:'Ukuran S sampai XXL',img:"Foto Item/08_Jaket_Gorpcore/Gorpcore Credifox Black S (68x53), M (70x55), L (72x57), XXL (78x63).jpg"},
  {id:'i032',name:'Credifox Reflective',price:15000,cat:'Jaket / Gorpcore',desc:'Reflective hitam',img:"Foto Item/08_Jaket_Gorpcore/Credifox Reflective Black M (70x55), L (72x57), XL (74x59).jpg"},
  {id:'i033',name:'Gorpcore Kilimanjaro',price:20000,cat:'Jaket / Gorpcore',desc:'',img:"Foto Item/08_Jaket_Gorpcore/Gorpcore Kilimanjaro Baby Pink M (64x52).jpg"},
  {id:'i034',name:'Gorpcore Jirion',price:15000,cat:'Jaket / Gorpcore',desc:'',img:"Foto Item/08_Jaket_Gorpcore/Gorpcore Jirion Black M.jpg"},
  {id:'i035',name:'Gorpcore Carumby',price:20000,cat:'Jaket / Gorpcore',desc:'',img:"Foto Item/08_Jaket_Gorpcore/Gorpcore Carumby Black XL (65x59).jpg"},
  {id:'i036',name:'Gorpcore Bogaboo',price:20000,cat:'Jaket / Gorpcore',desc:'',img:"Foto Item/08_Jaket_Gorpcore/Gorpcore Bogaboo Black S (66x50).jpg"},
  {id:'i037',name:'Gorpcore Had',price:20000,cat:'Jaket / Gorpcore',desc:'Rentang harga 15.000 - 20.000/hari',img:"Foto Item/08_Jaket_Gorpcore/Gorpcore Had Grey Furing Tipis M (65x58).jpg"},
  {id:'i038',name:'Gorpcore Wallhike',price:15000,cat:'Jaket / Gorpcore',desc:'',img:"Foto Item/08_Jaket_Gorpcore/Gorpcore Wallhike Furing Jaring S (68x54), M (70x57), L (72x60).jpg"},
  {id:'i039',name:'Gorpcore Fearless',price:15000,cat:'Jaket / Gorpcore',desc:'',img:"Foto Item/08_Jaket_Gorpcore/Gorpcore Fearless Lavender L (70x59).jpg"},
  {id:'i040',name:'Gorpcore Polos',price:10000,cat:'Jaket / Gorpcore',desc:'',img:"Foto Item/08_Jaket_Gorpcore/Gorpcore Polos Black M (72x54), L (75x57), XL (77x60).jpg"},
  {id:'i041',name:'Puffer Penak',price:20000,cat:'Jaket / Gorpcore',desc:'Rentang harga 15.000 - 20.000/hari',img:"Foto Item/07_Jaket_Puffer/Puffer Penak Black XL (72x65).jpg"},
  {id:'i042',name:'Puffer Quiksilver',price:15000,cat:'Jaket / Gorpcore',desc:'',img:"Foto Item/07_Jaket_Puffer/Puffer Quiksilver Black XXL.jpg"},

  {id:'i043',name:'Baselayer Wanita',price:10000,cat:'Baselayer',desc:'',img:"Foto Item/09_Baselayer/Baselayer Wanita Black M (50x42), L (52x43), XL (54x44).jpg"},
  {id:'i044',name:'Baselayer Pria Maniac',price:15000,cat:'Baselayer',desc:'',img:"Foto Item/09_Baselayer/Baselayer Pria Maniac Black M (67x48), XL (71x52).jpg"},
  {id:'i045',name:'Baselayer Pria Monte',price:15000,cat:'Baselayer',desc:'',img:"Foto Item/09_Baselayer/Baselayer Pria Monte Black L (50x69), XL (52x71), XXL (54x73).jpg"},
  {id:'i046',name:'Baselayer Pria Credifox',price:15000,cat:'Baselayer',desc:'',img:"Foto Item/09_Baselayer/Baselayer Pria Credifox Black M (66x50), L (68x52).jpg"},
  {id:'i047',name:'Baselayer Pria Sapala',price:15000,cat:'Baselayer',desc:'',img:"Foto Item/09_Baselayer/Baselayer Pria Sapala Black M, L.jpg"},

  {id:'i048',name:'Celana Cargo Parasut',price:15000,cat:'Celana',desc:'',img:"Foto Item/10_Celana/Celana Cargo Parasut Black Regular (40x100), Jumbo (45x96).jpg"},
  {id:'i049',name:'Cargo Hextstudio',price:15000,cat:'Celana',desc:'',img:"Foto Item/10_Celana/Cargo Hextstudio Army M (45x102).jpg"},
  {id:'i050',name:'Cargo Turtle Sage',price:15000,cat:'Celana',desc:'',img:"Foto Item/10_Celana/Cargo Turtle Sage L (50x105).jpg"},
  {id:'i051',name:'Cargo Freedo Camo',price:15000,cat:'Celana',desc:'',img:"Foto Item/10_Celana/Cargo Freedo Camo Allsize (50x100).jpg"},
  {id:'i052',name:'Cargo Baggy Seeking Leopard',price:15000,cat:'Celana',desc:'',img:"Foto Item/10_Celana/Cargo Baggy Seeking Leopard (70x98).jpg"},
  {id:'i053',name:'UPS Reflective Camo',price:15000,cat:'Celana',desc:'',img:"Foto Item/10_Celana/UPS Reflective Camo Allsize (50x100).jpg"},
  {id:'i054',name:'Celana Credifox',price:15000,cat:'Celana',desc:'',img:"Foto Item/10_Celana/Celana Credifox Black (40x97).jpg"},

  {id:'i055',name:"Kupluk Arc'",price:10000,cat:'Topi / Kupluk',desc:'',img:"Foto Item/05_Topi_Kupluk/Kupluk Arc' Beanie Arc' Black.jpg"},
  {id:'i056',name:'Kupluk Bintang',price:5000,cat:'Topi / Kupluk',desc:'',img:"Foto Item/05_Topi_Kupluk/Kupluk Bintang Beanie Bintang Black.jpg"},
  {id:'i057',name:'Kupluk Penak Kemping',price:5000,cat:'Topi / Kupluk',desc:'',img:"Foto Item/05_Topi_Kupluk/Kupluk Penak Beanie Penak Kemping.jpg"},
  {id:'i058',name:'Kupluk Spiderman',price:5000,cat:'Topi / Kupluk',desc:'',img:"Foto Item/05_Topi_Kupluk/Kupluk Spiderman Beanie Sarang Laba-Laba.jpg"},
  {id:'i059',name:'Topi Kalcer',price:5000,cat:'Topi / Kupluk',desc:'',img:"Foto Item/05_Topi_Kupluk/Topi Kalcer Bandana Black.jpg"},
  {id:'i060',name:'Topi Forclaz',price:5000,cat:'Topi / Kupluk',desc:'',img:"Foto Item/05_Topi_Kupluk/Topi Forclaz Abu Terang.jpg"},
  {id:'i061',name:'Topi Rimba Credifox',price:5000,cat:'Topi / Kupluk',desc:'',img:"Foto Item/05_Topi_Kupluk/Topi Rimba Credifox Bucket Hat Black.jpg"},
  {id:'i062',name:'Topi Rimba Avtech',price:5000,cat:'Topi / Kupluk',desc:'',img:"Foto Item/05_Topi_Kupluk/Topi Rimba Avtech Bucket Hat Army.jpg"},
  {id:'i063',name:'Topi Rimba Humblezing',price:15000,cat:'Topi / Kupluk',desc:'',img:"Foto Item/05_Topi_Kupluk/Topi Rimba Humblezing Bucket Hat Brown.jpg"},

  {id:'shoe001',name:'Rubtrack Low 36',price:15000,cat:'Sepatu Gunung',desc:'',img:"Foto Item/11_Sepatu_Gunung/Rubtrack Low EU 36 (24 cm), EU 38 (25 cm).jpg"},
  {id:'shoe002',name:'Rubtrack Low 38',price:15000,cat:'Sepatu Gunung',desc:'',img:"Foto Item/11_Sepatu_Gunung/Rubtrack Low EU 36 (24 cm), EU 38 (25 cm).jpg"},
  {id:'shoe003',name:'Hitec High 37',price:15000,cat:'Sepatu Gunung',desc:'',img:"Foto Item/11_Sepatu_Gunung/Hitec High EU 37 (23 cm).jpg"},
  {id:'shoe004',name:'Lavio High 38',price:15000,cat:'Sepatu Gunung',desc:'',img:"Foto Item/11_Sepatu_Gunung/Lavio High Cream EU 38 (23 cm).jpg"},
  {id:'shoe005',name:'Black Yak High 38',price:15000,cat:'Sepatu Gunung',desc:'',img:"Foto Item/11_Sepatu_Gunung/Black Yak High EU 38 (24 cm).jpg"},
  {id:'shoe006',name:'Rubtrack Low 37',price:15000,cat:'Sepatu Gunung',desc:'',img:"Foto Item/11_Sepatu_Gunung/Rubtrack Low EU 37 (24,5 cm).jpg"},
  {id:'shoe007',name:'Broadstone Low 37',price:15000,cat:'Sepatu Gunung',desc:'',img:"Foto Item/11_Sepatu_Gunung/Broadstone Low EU 37 (23 cm).jpg"},
  {id:'shoe008',name:'Rubtrack Low 37',price:15000,cat:'Sepatu Gunung',desc:'',img:"Foto Item/11_Sepatu_Gunung/Rubtrack Low EU 37 (24,5 cm).jpg"},
  {id:'shoe009',name:'Rubtrack High 37',price:15000,cat:'Sepatu Gunung',desc:'',img:"Foto Item/11_Sepatu_Gunung/Rubtrack High EU 37 (24,5 cm).jpg"},
  {id:'shoe010',name:'Treksta High 38',price:15000,cat:'Sepatu Gunung',desc:'',img:"Foto Item/11_Sepatu_Gunung/Treksta High EU 38 (24 cm).jpg"},
  {id:'shoe011',name:'Nepa High 38',price:15000,cat:'Sepatu Gunung',desc:'',img:"Foto Item/11_Sepatu_Gunung/Nepa High EU 38 (24 cm), EU 44 (28 cm).jpg"},
  {id:'shoe012',name:'Nepa High 44',price:15000,cat:'Sepatu Gunung',desc:'',img:"Foto Item/11_Sepatu_Gunung/Nepa High EU 38 (24 cm), EU 44 (28 cm).jpg"},
  {id:'shoe013',name:'Aero Low 38',price:15000,cat:'Sepatu Gunung',desc:'',img:"Foto Item/11_Sepatu_Gunung/Aero Low Blue EU 38 (24 cm).jpg"},
  {id:'shoe014',name:'Rubtrack Low 38',price:15000,cat:'Sepatu Gunung',desc:'',img:"Foto Item/11_Sepatu_Gunung/Rubtrack Low EU 36 (24 cm), EU 38 (25 cm).jpg"},
  {id:'shoe015',name:'Rubtrack Low 42',price:15000,cat:'Sepatu Gunung',desc:'',img:"Foto Item/11_Sepatu_Gunung/Rubtrack Low Grey EU 38 (25 cm), 42 (28 cm), 43 (28,5 cm).jpg"},
  {id:'shoe016',name:'Rubtrack Low 43',price:15000,cat:'Sepatu Gunung',desc:'',img:"Foto Item/11_Sepatu_Gunung/Rubtrack Low Grey EU 38 (25 cm), 42 (28 cm), 43 (28,5 cm).jpg"},
  {id:'shoe017',name:'Leisure High 39',price:15000,cat:'Sepatu Gunung',desc:''},
  {id:'shoe018',name:'Blackyak Low 41',price:15000,cat:'Sepatu Gunung',desc:'',img:"Foto Item/11_Sepatu_Gunung/Black Yak Low EU 41 (26 cm).jpg"},
  {id:'shoe019',name:'Lavio High 38',price:15000,cat:'Sepatu Gunung',desc:'',img:"Foto Item/11_Sepatu_Gunung/Lavio High Cream EU 38 (23 cm).jpg"},
  {id:'shoe020',name:'Ozark High 39',price:15000,cat:'Sepatu Gunung',desc:'',img:"Foto Item/11_Sepatu_Gunung/Ozark High EU 39 (24,5 cm).jpg"},
  {id:'shoe021',name:'Blackyak High 39',price:15000,cat:'Sepatu Gunung',desc:'',img:"Foto Item/11_Sepatu_Gunung/Black Yak High Red EU 39 (24,5 cm).jpg"},
  {id:'shoe022',name:'Ardiles Low 39',price:15000,cat:'Sepatu Gunung',desc:'',img:"Foto Item/11_Sepatu_Gunung/Ardiles Low Brown EU 39 (24,5 cm).jpg"},
  {id:'shoe023',name:'Ardiles Low 41',price:15000,cat:'Sepatu Gunung',desc:'',img:"Foto Item/11_Sepatu_Gunung/Ardiles Low Multi EU 39 (25 cm), 41 (26), 42 (26,5), 44 (27,5).jpg"},
  {id:'shoe024',name:'Ardiles Low 42',price:15000,cat:'Sepatu Gunung',desc:'',img:"Foto Item/11_Sepatu_Gunung/Ardiles Low Multi EU 39 (25 cm), 41 (26), 42 (26,5), 44 (27,5).jpg"},
  {id:'shoe025',name:'Ardiles Low 44',price:15000,cat:'Sepatu Gunung',desc:'',img:"Foto Item/11_Sepatu_Gunung/Ardiles Low Multi EU 39 (25 cm), 41 (26), 42 (26,5), 44 (27,5).jpg"},
  {id:'shoe026',name:'Ardiles Low 39',price:15000,cat:'Sepatu Gunung',desc:'',img:"Foto Item/11_Sepatu_Gunung/Ardiles Low Brown EU 39 (24,5 cm).jpg"},
  {id:'shoe027',name:'Ardiles Low 40',price:15000,cat:'Sepatu Gunung',desc:'',img:"Foto Item/11_Sepatu_Gunung/Ardiles Low Olive EU 40 (25 cm).jpg"},
  {id:'shoe028',name:'Aerostreet Low 40',price:15000,cat:'Sepatu Gunung',desc:'',img:"Foto Item/11_Sepatu_Gunung/Aerostreet Low Black EU 40 (25,9 cm).jpg"},
  {id:'shoe029',name:'Skecers Trail 41',price:15000,cat:'Sepatu Gunung',desc:'',img:"Foto Item/11_Sepatu_Gunung/Skechers Trail EU 41 (26,5 cm).jpg"},
  {id:'shoe030',name:'Aerostreet High 40',price:15000,cat:'Sepatu Gunung',desc:'',img:"Foto Item/11_Sepatu_Gunung/Aerostreet High Cream EU 40 (25,9 cm).jpg"},
  {id:'shoe031',name:'The Red Face High 40',price:15000,cat:'Sepatu Gunung',desc:'',img:"Foto Item/11_Sepatu_Gunung/The Red Face High EU 40 (25 cm).jpg"},
  {id:'shoe032',name:'Rubtrack High 40',price:15000,cat:'Sepatu Gunung',desc:'',img:"Foto Item/11_Sepatu_Gunung/Rubtrack High Black EU 40 (26,5 cm).jpg"},
  {id:'shoe033',name:'Rubtrack High 40',price:15000,cat:'Sepatu Gunung',desc:'',img:"Foto Item/11_Sepatu_Gunung/Rubtrack High Black EU 40 (26,5 cm).jpg"},
  {id:'shoe034',name:'Rubtrack High 40',price:15000,cat:'Sepatu Gunung',desc:'',img:"Foto Item/11_Sepatu_Gunung/Rubtrack High Black EU 40 (26,5 cm).jpg"},
  {id:'shoe035',name:'Lafuma Low 41',price:15000,cat:'Sepatu Gunung',desc:'',img:"Foto Item/11_Sepatu_Gunung/Lafuma Low EU 41 (25,5 cm).jpg"},
  {id:'shoe036',name:'Aerostreet Low 41',price:15000,cat:'Sepatu Gunung',desc:'',img:"Foto Item/11_Sepatu_Gunung/Aerostreet Low EU 41 (26,6 cm).jpg"},
  {id:'shoe037',name:'Aerostreet High 41',price:15000,cat:'Sepatu Gunung',desc:'',img:"Foto Item/11_Sepatu_Gunung/Aerostreet High Blue EU 41 (26,6 cm).jpg"},
  {id:'shoe038',name:'Aerostreet High 41',price:15000,cat:'Sepatu Gunung',desc:'',img:"Foto Item/11_Sepatu_Gunung/Aerostreet High Blue EU 41 (26,6 cm).jpg"},
  {id:'shoe039',name:'The North Face High 41',price:15000,cat:'Sepatu Gunung',desc:'',img:"Foto Item/11_Sepatu_Gunung/The North Face High EU 41 (26 cm).jpg"},
  {id:'shoe040',name:'Lotto Low 42',price:15000,cat:'Sepatu Gunung',desc:'',img:"Foto Item/11_Sepatu_Gunung/Lotto Low EU 42 (26,5 cm).jpg"},
  {id:'shoe041',name:'Aerostreet High 42',price:15000,cat:'Sepatu Gunung',desc:'',img:"Foto Item/11_Sepatu_Gunung/Aerostreet High Black EU 42 (27,2 cm).jpg"},
  {id:'shoe042',name:'Aerostreet High 42',price:15000,cat:'Sepatu Gunung',desc:'',img:"Foto Item/11_Sepatu_Gunung/Aerostreet High Black EU 42 (27,2 cm).jpg"},
  {id:'shoe043',name:'The North Face High 42',price:15000,cat:'Sepatu Gunung',desc:''},
  {id:'shoe044',name:'Leedo Low 42',price:15000,cat:'Sepatu Gunung',desc:'',img:"Foto Item/11_Sepatu_Gunung/Leedo Low EU 42 (26 cm).jpg"},
  {id:'shoe045',name:'Leedo Low 43',price:15000,cat:'Sepatu Gunung',desc:'',img:"Foto Item/11_Sepatu_Gunung/Leedo Low EU 43 (26,5 cm).jpg"},
  {id:'shoe046',name:'Spotec Low 42',price:15000,cat:'Sepatu Gunung',desc:'',img:"Foto Item/11_Sepatu_Gunung/Spotec Low EU 42 (27,5 cm).jpg"},
  {id:'shoe047',name:'Caiday Low 43',price:15000,cat:'Sepatu Gunung',desc:'',img:"Foto Item/11_Sepatu_Gunung/Caiday Low EU 43.jpg"},
  {id:'shoe048',name:'Ardiles Low 43',price:15000,cat:'Sepatu Gunung',desc:'',img:"Foto Item/11_Sepatu_Gunung/Ardiles Low EU 43 (27 cm).jpg"},
  {id:'shoe049',name:'Aerostreet Low 43',price:15000,cat:'Sepatu Gunung',desc:'',img:"Foto Item/11_Sepatu_Gunung/Aerostreet Low EU 43 (27,9 cm).jpg"},
  {id:'shoe050',name:'Aerostreet High 43',price:15000,cat:'Sepatu Gunung',desc:'',img:"Foto Item/11_Sepatu_Gunung/Aerostreet High EU 43 (27,9 cm).jpg"},
  {id:'shoe051',name:'Rubtrack High 44',price:15000,cat:'Sepatu Gunung',desc:'',img:"Foto Item/11_Sepatu_Gunung/Rubtrack High EU 44 (29 cm).jpg"},

  {id:'i084',name:'Trekking Pole Lipat',price:5000,cat:'Aksesoris',desc:'',img:"Foto Item/13_Trekking_Kacamata_Lain/Trekking Pole Lipat Compact Lipat.jpg"},
  {id:'i085',name:'Trekking Pole Seekday Yellow',price:15000,cat:'Aksesoris',desc:'',img:"Foto Item/13_Trekking_Kacamata_Lain/Trekking Pole Seekday Lipat Yellow.jpg"},
  {id:'i086',name:'Trekking Pole Jepit',price:10000,cat:'Aksesoris',desc:'',img:"Foto Item/13_Trekking_Kacamata_Lain/Trekking Pole Hitam Pengunci Jepit (Merk Random).jpg"},
  {id:'i087',name:'Trekking Pole Forclaz',price:10000,cat:'Aksesoris',desc:'',img:"Foto Item/13_Trekking_Kacamata_Lain/Trekking Pole Forclaz Batang Tunggal.jpg"},
  {id:'i088',name:'Headlamp Pendakian',price:5000,cat:'Aksesoris',desc:'',img:"Foto Item/12_Tidur_Cahaya_Safety/Headlamp 7 Mode Senter Kepala Cas 7 Mode Cahaya.jpg"},
  {id:'i089',name:'Kacamata Hiking',price:5000,cat:'Aksesoris',desc:'',img:"Foto Item/13_Trekking_Kacamata_Lain/Kacamata Hitam Bingkai Hitam Kaca Hitam.jpg"},
  {id:'i090',name:'Sarung Tangan Polar',price:5000,cat:'Aksesoris',desc:'',img:"Foto Item/12_Tidur_Cahaya_Safety/Sarung Tangan Polar Hitam Polos.jpg"},
  {id:'i091',name:'Masker Gas Respirator',price:10000,cat:'Aksesoris',desc:'',img:"Foto Item/12_Tidur_Cahaya_Safety/Masker Gas Respirator Wajib Pendakian Kawah Ijen.jpg"},

  {id:'i092',name:'Sleeping Bag',price:10000,cat:'Perlengkapan Camping',desc:'',img:"Foto Item/12_Tidur_Cahaya_Safety/Sleeping Bag Polar Kantong Tidur Bahan Polar.jpg"},
  {id:'i093',name:'Matras Foam',price:10000,cat:'Perlengkapan Camping',desc:'',img:"Foto Item/12_Tidur_Cahaya_Safety/Matras Foam Lipat Matras Tidur Lipat Ringan.jpg"},
  {id:'i094',name:'Matras Tidur Gulung',price:5000,cat:'Perlengkapan Camping',desc:'',img:"Foto Item/12_Tidur_Cahaya_Safety/Matras Gulung Spon Matras Tidur Gulung Spon.jpg"},
  {id:'i095',name:'Kursi Lipat',price:10000,cat:'Perlengkapan Camping',desc:'',img:"Foto Item/14_Furnitur_Alat_Masak/Kursi Lipat Speeds Kursi Lipat Standar.jpg"},
  {id:'i096',name:'Kursi Lipat Jumbo',price:15000,cat:'Perlengkapan Camping',desc:'',img:"Foto Item/14_Furnitur_Alat_Masak/Kursi Lipat Jumbo Kursi Lipat Bersantai.jpg"},
  {id:'i097',name:'Kursi Lipat Glamping',price:20000,cat:'Perlengkapan Camping',desc:'',img:"Foto Item/14_Furnitur_Alat_Masak/Kursi Lipat Glamping Speeds Mancing - Piknik.jpg"},
  {id:'i098',name:'Meja Box Glamping',price:15000,cat:'Perlengkapan Camping',desc:'',img:"Foto Item/14_Furnitur_Alat_Masak/Meja Box Glamping Dapat Diisi Peralatan Piknik.jpg"},
  {id:'i099',name:'Meja Lipat Aluminium',price:15000,cat:'Perlengkapan Camping',desc:'',img:"Foto Item/14_Furnitur_Alat_Masak/Meja Lipat Aluminium Meja Lipat Speeds Aluminium.jpg"},
  {id:'i100',name:'Meja Lipat Kain',price:10000,cat:'Perlengkapan Camping',desc:'',img:"Foto Item/14_Furnitur_Alat_Masak/Meja Lipat Kain Meja Lipat Speeds Kain.jpg"},
  {id:'i101',name:'Lampu Tenda Baterai',price:5000,cat:'Perlengkapan Camping',desc:'',img:"Foto Item/12_Tidur_Cahaya_Safety/Lampu Tenda Baterai Belum Termasuk Baterai.jpg"},
  {id:'i102',name:'Lampu Tenda Cas',price:8000,cat:'Perlengkapan Camping',desc:'',img:"Foto Item/12_Tidur_Cahaya_Safety/Lampu Tenda Cas Lampu Cas Siap Pakai.jpg"},
  {id:'i103',name:'Flysheet 2x3',price:10000,cat:'Perlengkapan Camping',desc:'',img:"Foto Item/01_Tenda_Flysheet/Flysheet 2 x 3 m Bigadventure.jpg"},
  {id:'i104',name:'Flysheet 4x5',price:15000,cat:'Perlengkapan Camping',desc:'',img:"Foto Item/01_Tenda_Flysheet/Flysheet 4 x 5 m Hexagonal Wildshell.jpg"},
  {id:'i105',name:'Tiang Flysheet',price:10000,cat:'Perlengkapan Camping',desc:'',img:"Foto Item/01_Tenda_Flysheet/Tiang Flysheet Sepasang Tiang Flysheet Tendaki.jpg"},
  {id:'i106',name:'Powerbank 10.000mAh',price:10000,cat:'Perlengkapan Camping',desc:'',img:"Foto Item/12_Tidur_Cahaya_Safety/Powerbank Black USB Output USB (Android) 10.000 mAh.jpg"},

  {id:'i107',name:'Kompor Koper',price:15000,cat:'Peralatan Masak',desc:'',img:"Foto Item/14_Furnitur_Alat_Masak/Kompor Koper Kompor Gas Koper.jpg"},
  {id:'i108',name:'Kompor Bulat Windproof',price:10000,cat:'Peralatan Masak',desc:'',img:"Foto Item/14_Furnitur_Alat_Masak/Kompor Bulat Kompor Bulat Windproof.jpg"},
  {id:'i109',name:'Gas Portable',price:7000,cat:'Peralatan Masak',desc:'per pcs',img:"Foto Item/14_Furnitur_Alat_Masak/Gas Portable Isi Gas ± 300 g.jpg"},
  {id:'i110',name:'Nesting / Panci',price:5000,cat:'Peralatan Masak',desc:'',img:"Foto Item/14_Furnitur_Alat_Masak/Nesting - Panci Panci Masak Outdoor.jpg"},
  {id:'i111',name:'Grill Pan Kotak',price:10000,cat:'Peralatan Masak',desc:'',img:"Foto Item/14_Furnitur_Alat_Masak/Grill Pan Kotak Alas Panggang Kotak.jpg"},
  {id:'i112',name:'Grill Pan Bulat',price:10000,cat:'Peralatan Masak',desc:'',img:"Foto Item/14_Furnitur_Alat_Masak/Grill Pan Bulat Diameter 34 cm.jpg"},
  {id:'i113',name:'Tea Set Picnic',price:10000,cat:'Peralatan Masak',desc:'',img:"Foto Item/14_Furnitur_Alat_Masak/Tea Set Picnic Tea Set Miniso.jpg"},
  {id:'i114',name:'Teko Kemping',price:5000,cat:'Peralatan Masak',desc:'',img:"Foto Item/14_Furnitur_Alat_Masak/Teko Kemping Teko Camping Outdoor.jpg"},
  {id:'i115',name:'Cangkir Mini',price:2000,cat:'Peralatan Masak',desc:'',img:"Foto Item/14_Furnitur_Alat_Masak/Cangkir Mini Cangkir Aluminium Mini.jpg"},
  {id:'i116',name:'Piring Plastik',price:2000,cat:'Peralatan Masak',desc:'',img:"Foto Item/14_Furnitur_Alat_Masak/Piring Satuan Piring Plastik Satuan.jpg"},
  {id:'i117',name:'Mangkok Sambal',price:2000,cat:'Peralatan Masak',desc:'',img:"Foto Item/14_Furnitur_Alat_Masak/Mangkok Sambal Mangkok Sambal Plastik Satuan.jpg"},
  {id:'i118',name:'Water Tank 5L',price:5000,cat:'Peralatan Masak',desc:'',img:"Foto Item/14_Furnitur_Alat_Masak/Water Tank 5L Jerigen Air Lipat 5 Liter.jpg"},
  {id:'i119',name:'Torch Gas',price:5000,cat:'Peralatan Masak',desc:'',img:"Foto Item/14_Furnitur_Alat_Masak/Torch Gas Portable Pemantik Torch Gas.jpg"},
  {id:'i120',name:'Tripod HP / Kamera',price:10000,cat:'Aksesoris',desc:'',img:"Foto Item/13_Trekking_Kacamata_Lain/Tripod HP - Kamera Tripod Standar HP & Kamera.jpg"},
  {id:'i121',name:'Tripod Mini',price:5000,cat:'Aksesoris',desc:'',img:"Foto Item/13_Trekking_Kacamata_Lain/Tripod Mini Tripod Mini untuk Handphone.jpg"},
  {id:'i122',name:'Lensa Apexel + Tripod',price:15000,cat:'Aksesoris',desc:''},
  {id:'i123',name:'Sumpit Aluminium',price:2000,cat:'Peralatan Masak',desc:'',img:"Foto Item/14_Furnitur_Alat_Masak/Sumpit Sepasang Sumpit Aluminium Sepasang.jpg"},
  {id:'i124',name:'Kuas Grill',price:2000,cat:'Peralatan Masak',desc:'',img:"Foto Item/14_Furnitur_Alat_Masak/Kuas Grill Kuas Oles Bumbu Grill.jpg"},
  {id:'i125',name:'Sendok Pisau 3in1',price:3000,cat:'Peralatan Masak',desc:'',img:"Foto Item/14_Furnitur_Alat_Masak/Sendok Pisau 3-in-1 Sendok + Garpu + Peluit.jpg"},
  {id:'i126',name:'Capitan Grill',price:3000,cat:'Peralatan Masak',desc:'',img:"Foto Item/14_Furnitur_Alat_Masak/Capitan Grill Capitan Grill Aluminium.jpg"},

  {id:'i127',name:'Keranjang Besar',price:15000,cat:'Piknik',desc:'',img:"Foto Item/16_Properti_Piknik/Keranjang Besar Keranjang Kotak Besar.jpg"},
  {id:'i128',name:'Keranjang Kecil',price:10000,cat:'Piknik',desc:'',img:"Foto Item/16_Properti_Piknik/Keranjang Kecil Keranjang Oval Kecil.jpg"},
  {id:'i129',name:'Keranjang Snack',price:2000,cat:'Piknik',desc:'',img:"Foto Item/16_Properti_Piknik/Keranjang Snack Keranjang Snack Mini.jpg"},
  {id:'i130',name:'Tas Eceng Gondok',price:10000,cat:'Piknik',desc:'',img:"Foto Item/16_Properti_Piknik/Tas Eceng Gondok Tas Anyaman Eceng Gondok.jpg"},
  {id:'i131',name:'Alas Waterproof',price:15000,cat:'Piknik',desc:'Rentang harga 5.000 - 15.000/hari',img:"Foto Item/16_Properti_Piknik/Alas Waterproof Biru Tikar Waterproof Biru.jpg"},
  {id:'i132',name:'Alas Kanvas Polos',price:15000,cat:'Piknik',desc:'',img:"Foto Item/16_Properti_Piknik/Alas Kanvas Polos Alas Kain Kanvas Polos.jpg"},
  {id:'i133',name:'Alas Kotak',price:15000,cat:'Piknik',desc:'',img:"Foto Item/16_Properti_Piknik/Alas Kotak Biru Alas Kain Kotak Biru.jpg"},
  {id:'i134',name:'Kamera Analog',price:5000,cat:'Piknik',desc:'',img:"Foto Item/16_Properti_Piknik/Kamera Analog Kamera Display Analog.jpg"},
  {id:'i135',name:'Koran Vintage',price:3000,cat:'Piknik',desc:'',img:"Foto Item/16_Properti_Piknik/Koran Vintage Koran Aesthetic Vintage.jpg"},
  {id:'i136',name:'Majalah Palsu',price:3000,cat:'Piknik',desc:'',img:"Foto Item/16_Properti_Piknik/Majalah Palsu Majalah Palsu - Dummy.jpg"},
  {id:'i137',name:'Buku Bacaan Asli',price:5000,cat:'Piknik',desc:'',img:"Foto Item/16_Properti_Piknik/Buku Bacaan Asli Buku Bacaan Asli.jpg"},
  {id:'i138',name:'Bunga Palsu',price:5000,cat:'Piknik',desc:'',img:"Foto Item/16_Properti_Piknik/Bunga Palsu Bunga Palsu Plastik.jpg"},
  {id:'i139',name:'Bunga Tulip',price:5000,cat:'Piknik',desc:'',img:"Foto Item/16_Properti_Piknik/Bunga Tulip Bunga Tulip Palsu.jpg"},
  {id:'i140',name:'Bunga Edelweis',price:5000,cat:'Piknik',desc:'',img:"Foto Item/16_Properti_Piknik/Bunga Edelweis Edelweis Abadi Budidaya.jpg"},
  {id:'i141',name:'Cermin Oval',price:5000,cat:'Piknik',desc:'',img:"Foto Item/16_Properti_Piknik/Cermin Oval Cermin Aesthetic Oval.jpg"},
  {id:'i142',name:'Cermin Love',price:5000,cat:'Piknik',desc:'',img:"Foto Item/16_Properti_Piknik/Cermin Love Cermin Aesthetic Love.jpg"},
  {id:'i143',name:'Piring Kayu',price:2000,cat:'Piknik',desc:'',img:"Foto Item/16_Properti_Piknik/Piring Kayu Piring Picnic Bahan Kayu.jpg"},
  {id:'i144',name:'Alat Makan Kayu',price:2000,cat:'Piknik',desc:'',img:"Foto Item/16_Properti_Piknik/Alat Makan Kayu Sendok & Garpu Kayu.jpg"},
  {id:'i145',name:'Gelas Kayu',price:2000,cat:'Piknik',desc:'',img:"Foto Item/16_Properti_Piknik/Gelas Kayu Gelas Picnic Bahan Kayu.jpg"},
  {id:'i146',name:'Tatakan Gelas',price:2000,cat:'Piknik',desc:'',img:"Foto Item/16_Properti_Piknik/Tatakan Gelas 2 Tatakan Gelas Kayu.jpg"},
  {id:'i147',name:'Payung Aesthetic',price:5000,cat:'Piknik',desc:'',img:"Foto Item/16_Properti_Piknik/Payung Aesthetic Payung Transparan Aesthetic.jpg"}
];

const ITEMS_PAKET = [
  {id:'p1',name:'Kemping Ceria 1',price:90000,cat:'Paket Kemping',desc:'Tenda 2 Layer 4-5P (1 pcs), Kompor + Gas + Nesting (1 paket), Matras tidur (2 pcs), Sleeping bag (2 pcs), Headlamp (2 pcs)',img:"Foto Item/17_Paket_Kemping/Kemping Ceria 1.jpg"},
  {id:'p2',name:'Kemping Ceria 2',price:115000,cat:'Paket Kemping',desc:'Tenda 2 Layer 4-5P (1 pcs), Kompor + Gas + Nesting (1 paket), Matras tidur (2 pcs), Sleeping bag (2 pcs), Headlamp (2 pcs), Kursi lipat (2 pcs), Meja kain (1 pcs)',img:"Foto Item/17_Paket_Kemping/Kemping Ceria 2.jpg"},
  {id:'p3',name:'Kemping Ceria 3',price:135000,cat:'Paket Kemping',desc:'Tenda 2 Layer 4-5P (1 pcs), Kompor + Gas + Nesting (1 paket), Matras tidur (2 pcs), Tas keril 60L (1 pcs), Sleeping bag (2 pcs), Headlamp (2 pcs), Kursi lipat (2 pcs), Meja kain (1 pcs), Lampu tenda (1 pcs, belum termasuk baterai)',img:"Foto Item/17_Paket_Kemping/Kemping Ceria 3.jpg"},
  {id:'p4',name:'Kemping Rame2',price:275000,cat:'Paket Kemping',desc:'Tenda 2 Layer 4-5P (2 pcs), Kompor + Gas + Nesting (1 paket), Matras tidur (4 pcs), Tas keril 60L (2 pcs), Sleeping bag (4 pcs), Headlamp (4 pcs), Kursi lipat (4 pcs), Meja kain (2 pcs), Lampu tenda (2 pcs, belum termasuk baterai)',img:"Foto Item/17_Paket_Kemping/Kemping Rame-Rame.jpg"},
  {id:'p5',name:'Kemping Berdua',price:75000,cat:'Paket Kemping',desc:'Tenda 2 Layer 2P (1 pcs), Kompor + Gas + Nesting (1 paket), Matras tidur (2 pcs), Sleeping bag (2 pcs), Headlamp (2 pcs)',img:"Foto Item/17_Paket_Kemping/Kemping Berdua.jpg"},
  {id:'p6',name:'Kemping Bertiga',price:100000,cat:'Paket Kemping',desc:'Tenda 2 Layer 3-4P (1 pcs), Kompor + Gas + Nesting (1 paket), Matras tidur (3 pcs), Sleeping bag (3 pcs), Headlamp (3 pcs)',img:"Foto Item/17_Paket_Kemping/Kemping Bertiga.jpg"},
  {id:'p7',name:'Kemping Berempat',price:125000,cat:'Paket Kemping',desc:'Tenda 2 Layer 4-5P (1 pcs), Kompor + Gas + Nesting (1 paket), Matras tidur (4 pcs), Sleeping bag (4 pcs), Headlamp (4 pcs)',img:"Foto Item/17_Paket_Kemping/Kemping Berempat.jpg"},
  {id:'p8',name:'Kemping Komplit',price:175000,cat:'Paket Kemping',desc:'Tenda 2 Layer 4-5P (1 pcs), Kompor + Gas + Nesting (1 paket), Matras tidur (4 pcs), Sleeping bag (4 pcs), Headlamp (4 pcs), Kursi lipat (4 pcs), Meja lipat (2 pcs), Lampu tenda (1 pcs, belum termasuk baterai)',img:"Foto Item/17_Paket_Kemping/Kemping Komplit.jpg"},
  {id:'p9',name:'Kemping Ranti Ber-2',price:115000,cat:'Paket Kemping',desc:'Tenda 2 Layer 2P (1 pcs), Kompor + Gas + Nesting (1 paket), Matras tidur (2 pcs), Sleeping bag (2 pcs), Headlamp (2 pcs), Keril 60L (1 pcs), Trekking pole (2 pcs)',img:"Foto Item/17_Paket_Kemping/Kemping Ranti Ber-2.jpg"},
  {id:'p10',name:'Kemping Ranti Ber-4',price:200000,cat:'Paket Kemping',desc:'Tenda 2 Layer 3-4P (1 pcs), Kompor + Gas + Nesting (1 paket), Matras tidur (4 pcs), Sleeping bag (4 pcs), Headlamp (4 pcs), Keril 60L (2 pcs), Trekking pole (4 pcs), Lampu tenda (1 pcs)',img:"Foto Item/17_Paket_Kemping/Kemping Ranti Ber-4.jpg"},

  {id:'p11',name:'Paket Ijen Basic',price:25000,cat:'Paket Ijen',desc:'Trekking pole, Masker gas, Sarung tangan, Headlamp',img:"Foto Item/18_Paket_Mendaki_Ijen/Paket Ijen (Basic).jpg"},
  {id:'p12',name:'Paket Ijen A',price:35000,cat:'Paket Ijen',desc:'Trekking pole, Masker gas, Sarung tangan, Headlamp, Sepatu',img:"Foto Item/18_Paket_Mendaki_Ijen/Paket Ijen A.jpg"},
  {id:'p13',name:'Paket Ijen B',price:45000,cat:'Paket Ijen',desc:'Trekking pole, Masker gas, Sepatu, Sarung tangan, Headlamp, Jaket',img:"Foto Item/18_Paket_Mendaki_Ijen/Paket Ijen B.jpg"},
  {id:'p14',name:'Paket Ijen Komplit',price:60000,cat:'Paket Ijen',desc:'Trekking pole, Masker gas, Sepatu, Sarung tangan, Headlamp, Jaket, Celana',img:"Foto Item/18_Paket_Mendaki_Ijen/Paket Ijen Komplit.jpg"},

  {id:'p39',name:'Paket Mendaki',price:65000,cat:'Paket Tektok',desc:'Trekking pole, Sepatu gunung, Sarung tangan, Hydropack, Jaket, Celana, Headlamp',img:"Foto Item/18_Paket_Mendaki_Ijen/Paket Mendaki.jpg"},
  {id:'p15',name:'Tektok Basic',price:30000,cat:'Paket Tektok',desc:'Trekking pole (2 pcs), Hydropack (1 pcs)',img:"Foto Item/18_Paket_Mendaki_Ijen/Tektok (Basic).jpg"},
  {id:'p16',name:'Tektok A',price:40000,cat:'Paket Tektok',desc:'Trekking pole (2 pcs), Hydropack (1 pcs), Jaket (1 pcs)',img:"Foto Item/18_Paket_Mendaki_Ijen/Tektok A.jpg"},
  {id:'p17',name:'Tektok B',price:50000,cat:'Paket Tektok',desc:'Trekking pole (2 pcs), Sepatu (1 pasang), Hydropack (1 pcs), Jaket (1 pcs)',img:"Foto Item/18_Paket_Mendaki_Ijen/Tektok B.jpg"},
  {id:'p18',name:'Tektok Komplit',price:65000,cat:'Paket Tektok',desc:'Trekking pole (2 pcs), Sepatu (1 pasang), Hydropack (1 pcs), Jaket (1 pcs), Celana (1 pcs)',img:"Foto Item/18_Paket_Mendaki_Ijen/Tektok Komplit.jpg"},

  {id:'p19',name:'Paket Memasak',price:20000,cat:'Paket Masak / Grill',desc:'Kompor bulat / kotak, Gas portable, Nesting / panci, Cangkir mini',img:"Foto Item/19_Paket_Masak_Grill/Paket Memasak.jpg"},
  {id:'p20',name:'Memasak Komplit',price:25000,cat:'Paket Masak / Grill',desc:'Kompor bulat / kotak, Gas portable, Nesting / panci, Sendok 3-in-1, Cangkir mini (2 pcs), Water tank 5L',img:"Foto Item/19_Paket_Masak_Grill/Memasak Komplit.jpg"},
  {id:'p21',name:'Grill Ceria',price:25000,cat:'Paket Masak / Grill',desc:'Kompor koper (1 pcs), Gas (1 pcs), Grill pan (1 pcs)',img:"Foto Item/19_Paket_Masak_Grill/Grill Ceria.jpg"},
  {id:'p22',name:'Grill Komplit',price:35000,cat:'Paket Masak / Grill',desc:'Grill pan (1 pcs), Kompor koper (1 pcs), Gas (1 pcs), Sumpit (2 pasang), Mangkok sambal (1 pcs), Piring (2 pcs), Kuas grill (1 pcs), Capitan grill (1 pcs)',img:"Foto Item/19_Paket_Masak_Grill/Grill Komplit.jpg"},
  {id:'p23',name:'Paket Ceria',price:50000,cat:'Paket Masak / Grill',desc:'Kursi XL (2 pcs), Meja aluminium (1 pcs), Kompor bulat (1 pcs), Gas (1 pcs), Nesting (1 set)',img:"Foto Item/19_Paket_Masak_Grill/Paket Ceria.jpg"},
  {id:'p24',name:'Paket Memengan',price:50000,cat:'Paket Masak / Grill',desc:'Kursi XL (2 pcs), Meja kain (1 pcs), Kompor koper (1 pcs), Gas portable (1 pcs), Nesting / panci (1 set)',img:"Foto Item/19_Paket_Masak_Grill/Paket Memengan.jpg"},
  {id:'p25',name:'Paket Dolanan',price:45000,cat:'Paket Masak / Grill',desc:'Kursi XL (2 pcs), Meja kain (1 pcs), Kompor bulat (1 pcs), Gas portable (1 pcs), Nesting / panci (1 set)',img:"Foto Item/19_Paket_Masak_Grill/Paket Dolanan.jpg"},
  {id:'p26',name:'Paket Bahagia',price:55000,cat:'Paket Masak / Grill',desc:'Kursi XL (2 pcs), Meja aluminium (1 pcs), Kompor koper (1 pcs), Gas (1 pcs), Grill pan (1 pcs)',img:"Foto Item/19_Paket_Masak_Grill/Paket Bahagia.jpg"},

  {id:'p27',name:'2 Kursi XL',price:15000,cat:'Paket Kursi & Meja',desc:'Kursi XL (2 pcs)'},
  {id:'p28',name:'4 Kursi XL',price:30000,cat:'Paket Kursi & Meja',desc:'Kursi XL (4 pcs)'},
  {id:'p29',name:'6 Kursi XL',price:40000,cat:'Paket Kursi & Meja',desc:'Kursi XL (6 pcs)'},
  {id:'p30',name:'8 Kursi XL',price:50000,cat:'Paket Kursi & Meja',desc:'Kursi XL (8 pcs)'},
  {id:'p31',name:'2 Kursi XL + 1 Meja Kain',price:25000,cat:'Paket Kursi & Meja',desc:'Kursi XL (2 pcs), Meja kain (1 pcs)'},
  {id:'p32',name:'2 Kursi XL + 1 Meja Aluminium',price:30000,cat:'Paket Kursi & Meja',desc:'Kursi XL (2 pcs), Meja aluminium (1 pcs)'},
  {id:'p33',name:'4 Kursi XL + 2 Meja Kain',price:40000,cat:'Paket Kursi & Meja',desc:'Kursi XL (4 pcs), Meja kain (2 pcs)'},
  {id:'p34',name:'4 Kursi XL + 1 Meja Aluminium',price:40000,cat:'Paket Kursi & Meja',desc:'Kursi XL (4 pcs), Meja aluminium (1 pcs)'},
  {id:'p40',name:'Paket Jumbo',price:20000,cat:'Paket Kursi & Meja',desc:'Kursi lipat jumbo (2 pcs)',img:"Foto Item/19_Paket_Masak_Grill/Paket Jumbo.jpg"},
  {id:'p41',name:'Paket Bersantai',price:40000,cat:'Paket Kursi & Meja',desc:'Kursi lipat glamping (2 pcs), Box meja (1 pcs)',img:"Foto Item/19_Paket_Masak_Grill/Paket Bersantai.jpg"},

  {id:'p35',name:'Paket Kencan',price:30000,cat:'Paket Piknik',desc:'',img:"Foto Item/20_Paket_Piknik/Paket Kencan.jpg"},
  {id:'p36',name:'Paket Pasang',price:35000,cat:'Paket Piknik',desc:'',img:"Foto Item/20_Paket_Piknik/Paket Pasang.jpg"},
  {id:'p37',name:'Paket Konco',price:50000,cat:'Paket Piknik',desc:'',img:"Foto Item/20_Paket_Piknik/Paket Konco.jpg"},
  {id:'p38',name:'Penak Ngeteh',price:25000,cat:'Paket Piknik',desc:'',img:"Foto Item/20_Paket_Piknik/Penak Ngeteh.jpg"}
];

const ITEMS_PIKNIK = ITEMS_PAKET
  .filter(item => item.cat === 'Paket Piknik')
  .map(item => ({...item,id:`k_${item.id}`}));
const MANAGED_ITEMS_KEY = 'pkb_managed_items_v1';
const PACKAGE_CATEGORY_SET = new Set(['Paket Kemping','Paket Ijen','Paket Tektok','Paket Masak / Grill','Paket Kursi & Meja','Paket Piknik']);
function normalizeManagedItem(item){
  const id=String(item && item.id || '').trim();
  const name=String(item && item.name || '').trim();
  const cat=String(item && item.cat || '').trim();
  const price=Math.max(0,Number(item && item.price || 0));
  const desc=String(item && item.desc || '').trim();
  const img=String(item && item.img || '').trim();
  const type=String(item && item.type || '').toLowerCase()==='paket' || PACKAGE_CATEGORY_SET.has(cat) ? 'paket' : 'satuan';
  if(!id || !name || !cat)return null;
  return {id,name,price,cat,desc,img,type};
}
function getManagedItems(){
  const items=[
    ...ITEMS_SATUAN.map(item=>({...item,type:'satuan'})),
    ...ITEMS_PAKET.map(item=>({...item,type:'paket'}))
  ];
  const seen=new Set();
  return items
    .map(normalizeManagedItem)
    .filter(item=>{
      if(!item || seen.has(item.id))return false;
      seen.add(item.id);
      return true;
    });
}
function syncManagedItemsToRuntime(items){
  const bundledShoes=[...ITEMS_SATUAN,...ITEMS_PAKET].filter(item=>item.cat==='Sepatu Gunung');
  const normalized=(Array.isArray(items)?items:[]).map(normalizeManagedItem).filter(item=>item && item.cat!=='Sepatu Gunung');
  normalized.push(...bundledShoes.map(item=>normalizeManagedItem({...item,type:'satuan'})));
  const bundledItems=new Map([...ITEMS_SATUAN,...ITEMS_PAKET].map(item=>[item.id,item]));
  normalized.forEach(item=>{
    const bundled=bundledItems.get(item.id);
    if(bundled && !item.img && bundled.img)item.img=bundled.img;
  });
  ITEMS_SATUAN.length=0;
  ITEMS_PAKET.length=0;
  normalized.forEach(item=>{
    const target=item.type==='paket' ? ITEMS_PAKET : ITEMS_SATUAN;
    target.push({id:item.id,name:item.name,price:item.price,cat:item.cat,desc:item.desc,img:item.img||''});
  });
}
function saveManagedItems(items){
  const normalized=(Array.isArray(items)?items:[]).map(normalizeManagedItem).filter(Boolean);
  localStorage.setItem(MANAGED_ITEMS_KEY,JSON.stringify(normalized));
  syncManagedItemsToRuntime(normalized);
  const availableCats=new Set(getManagedItems().map(item=>item.cat));
  if(activecat!=='Semua' && !availableCats.has(activecat))activecat='Semua';
  catalogFirstPaintDone=true;
  renderTab();
  requestCartUiRefresh();
  if(typeof renderStockRows==='function')renderStockRows(adminStockSnapshot||itemStockMap);
  if(typeof renderAdminItemManager==='function')renderAdminItemManager();
}
function loadManagedItemsFromStorage(){
  try{
    const raw=localStorage.getItem(MANAGED_ITEMS_KEY);
    if(!raw)return;
    const parsed=JSON.parse(raw);
    if(Array.isArray(parsed) && parsed.length){
      syncManagedItemsToRuntime(parsed);
    }
  }catch(_err){}
}
function getItemCategories(){
  return [...new Set(getManagedItems().map(item=>item.cat).filter(Boolean))]
    .sort((a,b)=>a.localeCompare(b,'id',{sensitivity:'base'}));
}
// --- CONSOLIDATED CATALOG FOR DAFTAR HARGA ---
function buildKatalogSections(){
  const sections = [];
  const catOrder = [
    'Tenda',
    'Carrier / Tas',
    'Hydropack / Daypack',
    'Jaket / Gorpcore',
    'Baselayer',
    'Celana',
    'Topi / Kupluk',
    'Sepatu Gunung',
    'Aksesoris',
    'Perlengkapan Camping',
    'Peralatan Masak',
    'Piknik'
  ];
  catOrder.forEach(catName => {
    const items = ITEMS_SATUAN
      .filter(item => item.cat === catName)
      .map(item => ({name:item.name,price:item.price,desc:item.desc||''}));
    if(items.length){
      sections.push({title:`Sewa Satuan - ${catName}`,items});
    }
  });
  const packageOrder=['Paket Kemping','Paket Ijen','Paket Tektok','Paket Masak / Grill','Paket Kursi & Meja','Paket Piknik'];
  packageOrder.forEach(catName=>{
    const items=ITEMS_PAKET
      .filter(item=>item.cat===catName)
      .map(item=>({name:item.name,price:item.price,desc:item.desc||''}));
    if(items.length){
      sections.push({title:catName,items});
    }
  });
  return sections;
}

// --- STATE ---
let activeTab = 'catalog';
let activecat = 'Semua';
let cart = [];
let allItems = [];
let currentOrderNum = '';
let ordersCache = [];
let lastInvoicePayload = null;
let itemStockMap = {};
let isSubmittingOrder = false;
let catalogShowAll = false;
let filterExpanded = false;
const animatedItemIds = new Set();
const CATALOG_INITIAL_ROWS = 5;
let cartUiRaf = null;
let lastCartRenderHash = '';
let catalogFirstPaintDone = false;

const GAS_WEB_APP_URL_KEY = 'PKB_GAS_WEB_APP_URL';
const GAS_WEB_APP_URL_DEFAULT = 'https://script.google.com/macros/s/AKfycbwIfa41ZkjXiNT3Kb7DzdeBIHE0DUHhQ1jUXBwZjtvjjKeZXE-Jv3qNwtsTQLzfUeJ7/exec';
function normalizeGasEndpointUrl(url){
  const raw=String(url||'').trim();
  if(!raw)return'';
  if(!/^https?:\/\//i.test(raw))return'';
  if(!raw.includes('/exec') && !raw.includes('/dev'))return'';
  return raw;
}
// Bisa dioverride sementara via:
const GAS_WEB_APP_URL_OVERRIDE_RAW = localStorage.getItem(GAS_WEB_APP_URL_KEY)||'';
const GAS_WEB_APP_URL_OVERRIDE = normalizeGasEndpointUrl(GAS_WEB_APP_URL_OVERRIDE_RAW);
if(GAS_WEB_APP_URL_OVERRIDE_RAW && !GAS_WEB_APP_URL_OVERRIDE){
  localStorage.removeItem(GAS_WEB_APP_URL_KEY);
}
const GAS_WEB_APP_URL = GAS_WEB_APP_URL_OVERRIDE || GAS_WEB_APP_URL_DEFAULT;
const ADMIN_TOKEN_KEY = 'penak_admin_token';
const ORDER_STATUS = ['Aktif','Selesai'];
const STOCK_STATUS = ['tersedia','habis','maintenance'];
const WA_NUMBER_DISPLAY = '081333758178';
const WA_NUMBER_INTERNATIONAL = '';

// --- UTILS ---
const fmt = n => new Intl.NumberFormat('id-ID',{style:'currency',currency:'IDR',minimumFractionDigits:0}).format(n);
function parseDateFlexible(value){
  if(value===null || typeof value==='undefined')return null;
  if(Object.prototype.toString.call(value)==='[object Date]' && !Number.isNaN(value.getTime()))return value;
  const raw=String(value).trim();
  if(!raw)return null;
  if(/^\d{4}-\d{2}-\d{2}$/.test(raw)){
    const d=new Date(`${raw}T00:00:00`);
    return Number.isNaN(d.getTime()) ? null : d;
  }
  if(/^\d{2}\/\d{2}\/\d{4}$/.test(raw)){
    const p=raw.split('/');
    const d=new Date(Number(p[2]),Number(p[1])-1,Number(p[0]));
    return Number.isNaN(d.getTime()) ? null : d;
  }
  const parsed=new Date(raw);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}
function fmtDateIndonesia(value){
  const d=parseDateFlexible(value);
  if(!d)return'-';
  return d.toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'});
}
function toast(msg){
  const t=document.getElementById('toast');
  const msgEl=document.getElementById('toastMsg');
  if(!t || !msgEl) return;
  msgEl.innerText=msg;
  t.classList.add('show');
  setTimeout(()=>t.classList.remove('show'),2600);
}
function renderGridLoading(){
  const g=document.getElementById('itemGrid');
  if(!g)return;
  const skeletonCount=Math.max(6,Math.min(10,getCatalogPreviewLimit()));
  g.innerHTML=`<div class="catalog-skeleton">${new Array(skeletonCount).fill('<div class="skeleton-card"></div>').join('')}</div>`;
}
function getCheckoutReadiness(){
  const nama=(getNamaPemesan()||'').trim();
  const wa=(getWaPemesan()||'').trim();
  const dur=Math.max(1,parseInt(document.getElementById('durasiSewa')?.value,10)||1);
  const tgl=(document.getElementById('tglPesan')?.value||'').trim();
  const hasName=nama.length>=3;
  const hasDate=!!tgl;
  const hasCart=cart.length>0;
  const waValid=(!wa || /^(08|62)[0-9]{8,12}$/.test(wa.replace(/\D/g,'')));
  const durValid=dur>=1 && dur<=365;
  const ready=hasName && hasDate && hasCart && waValid && durValid;
  const status='';
  return {ready,status};
}
function updateCheckoutConfidence(){
  const state=getCheckoutReadiness();
  ['confidenceStripD','confidenceStripM'].forEach(id=>{
    const strip=document.getElementById(id);
    if(strip)strip.classList.toggle('is-ready',state.ready);
  });
  const statusD=document.getElementById('confidenceStatusD');
  const statusM=document.getElementById('confidenceStatusM');
  if(statusD)statusD.innerText=state.status;
  if(statusM)statusM.innerText=state.status;
}
function bindCheckoutConfidenceWatcher(){
  const ids=['namaPemesan','waPemesan','jaminanPemesan','catatanPemesan','tglPesan','durasiSewa','namaPesananM','waPesananM','jaminanPesananM','catatanPesananM','tglPesanM','durasiM'];
  ids.forEach(id=>{
    const el=document.getElementById(id);
    if(!el)return;
    const evt=el.tagName==='SELECT' ? 'change' : 'input';
    el.addEventListener(evt,()=>updateCheckoutConfidence(),{passive:true});
    if(evt!=='change'){
      el.addEventListener('change',()=>updateCheckoutConfidence(),{passive:true});
    }
  });
}
function escapeHtml(v){return String(v??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]))}
function isGasConfigured(){return !!normalizeGasEndpointUrl(GAS_WEB_APP_URL)}
function toISODate(dateObj){
  if(!dateObj || Number.isNaN(dateObj.getTime()))return'';
  const y=String(dateObj.getFullYear());
  const m=String(dateObj.getMonth()+1).padStart(2,'0');
  const d=String(dateObj.getDate()).padStart(2,'0');
  return `${y}-${m}-${d}`;
}
function getTanggalKembaliISO(tglAmbil,durasi){if(!tglAmbil)return'';const d=new Date(tglAmbil+'T00:00:00');d.setDate(d.getDate()+(parseInt(durasi)||1));return toISODate(d)}
function formatDateForDb(value){
  if(!value)return'';
  const parsed=parseDateFlexible(value);
  if(!parsed)return String(value||'').trim();
  return fmtDateIndonesia(parsed);
}
function formatItemList(){return cart.map(i=>`${i.name} x${i.qty}`).join(', ')}
function isCartSheetOpen(){const s=document.getElementById('cartSheet');return !!(s&&s.classList.contains('open'))}
function getSyncedValue(desktopId,mobileId){
  const desktopEl=document.getElementById(desktopId);
  const mobileEl=document.getElementById(mobileId);
  const desktop=(desktopEl?.value||'').trim();
  const mobile=(mobileEl?.value||'').trim();
  return isCartSheetOpen() ? (mobile||desktop) : (desktop||mobile);
}
function getNamaPemesan(){return getSyncedValue('namaPemesan','namaPesananM')}
function getWaPemesan(){return getSyncedValue('waPemesan','waPesananM')}
function getJaminanPemesan(){return getSyncedValue('jaminanPemesan','jaminanPesananM')}
function getCatatanPemesan(){return getSyncedValue('catatanPemesan','catatanPesananM')}
function getInputValue(id){const el=document.getElementById(id);return el?String(el.value||''):''}
function setInputValue(id,value){const el=document.getElementById(id);if(el)el.value=String(value||'')}
function syncDesktopToMobileForm(force){
  const forceSync=!!force;
  const pairs=[
    ['namaPemesan','namaPesananM'],
    ['waPemesan','waPesananM'],
    ['jaminanPemesan','jaminanPesananM'],
    ['catatanPemesan','catatanPesananM'],
    ['tglPesan','tglPesanM'],
    ['durasiSewa','durasiM']
  ];
  pairs.forEach(([deskId,mobId])=>{
    const desk=getInputValue(deskId);
    const mob=getInputValue(mobId);
    if(forceSync || !mob){
      setInputValue(mobId,desk);
    }
  });
}
function syncMobileToDesktopForm(){
  const pairs=[
    ['namaPesananM','namaPemesan'],
    ['waPesananM','waPemesan'],
    ['jaminanPesananM','jaminanPemesan'],
    ['catatanPesananM','catatanPemesan'],
    ['tglPesanM','tglPesan'],
    ['durasiM','durasiSewa']
  ];
  pairs.forEach(([mobId,deskId])=>{
    const mob=getInputValue(mobId);
    setInputValue(deskId,mob);
  });
}
function saveOrderDraft(){}
function restoreOrderDraft(){}
function bindOrderDraftAutosave(){}
function resetOrderInputsOnReload(){
  const today=toISODate(new Date());
  try{sessionStorage.removeItem('penak_order_draft_v1')}catch(_err){}
  setInputValue('namaPemesan','');
  setInputValue('waPemesan','');
  setInputValue('jaminanPemesan','');
  setInputValue('catatanPemesan','');
  setInputValue('tglPesan',today);
  setInputValue('durasiSewa','1');
  setInputValue('namaPesananM','');
  setInputValue('waPesananM','');
  setInputValue('jaminanPesananM','');
  setInputValue('catatanPesananM','');
  setInputValue('tglPesanM',today);
  setInputValue('durasiM','1');
  setInputValue('adminUsername','');
  setInputValue('adminPassword','');
  setInputValue('adminStockSearch','');
  setInputValue('adminFilterMode','all');
  setInputValue('adminFilterDate','');
  setInputValue('adminFilterMonth','');
  setInputValue('adminSortMode','date_desc');
  setInputValue('searchInput','');
  const clearBtn=document.getElementById('clearSearch');
  if(clearBtn)clearBtn.classList.remove('show');
  cart=[];
  lastCartRenderHash='';
}
function getStockStatusById(id){
  const status=String(itemStockMap[id]||'tersedia').toLowerCase();
  return STOCK_STATUS.includes(status)?status:'tersedia';
}
function isItemAvailable(id){return getStockStatusById(id)==='tersedia'}
function applyStockMap(rawMap){
  itemStockMap={};
  Object.keys(rawMap||{}).forEach(k=>{itemStockMap[k]=String(rawMap[k]||'tersedia').toLowerCase()});
  cart=cart.filter(item=>isItemAvailable(item.id));
  renderTab();
  requestCartUiRefresh();
}
function setSubmitLoading(isLoading){
  const desktopBtn=document.getElementById('btnOrderD');
  if(desktopBtn){
    desktopBtn.disabled=!!isLoading;
    desktopBtn.innerHTML=isLoading?'<i class="fas fa-spinner fa-spin"></i> Memproses...':'<i class="fas fa-shopping-bag"></i> Buat Pesanan';
  }
  const mobileBtn=document.getElementById('btnOrderM');
  if(mobileBtn){
    mobileBtn.disabled=!!isLoading;
    mobileBtn.innerHTML=isLoading?'<i class="fas fa-spinner fa-spin"></i> Memproses...':'<i class="fas fa-receipt"></i> Buat Pesanan';
  }
  const mobileBottomBtn=document.getElementById('btnMobOrderMain');
  if(mobileBottomBtn){
    mobileBottomBtn.disabled=!!isLoading;
    if(isLoading){
      mobileBottomBtn.innerHTML='<i class="fas fa-spinner fa-spin"></i> Memproses...';
    }else{
      updateMobileBottomButtonState();
    }
  }
}
function updateMobileBottomButtonState(){
  const btn=document.getElementById('btnMobOrderMain');
  if(!btn)return;
  if(isCartSheetOpen()){
    btn.innerHTML='<i class="fas fa-receipt"></i> Buat Pesanan';
    btn.setAttribute('aria-label','Buat Pesanan');
  }else{
    btn.innerHTML='<i class="fas fa-shopping-bag"></i> Lihat Keranjang';
    btn.setAttribute('aria-label','Lihat Keranjang');
  }
}
function buildCurrentOrderPayload(){
  const nama=getNamaPemesan();
  const wa=getWaPemesan();
  const jaminan=getJaminanPemesan();
  const catatan=getCatatanPemesan();
  const tgl=document.getElementById('tglPesan').value;
  const dur=parseInt(document.getElementById('durasiSewa').value)||1;
  const total=cart.reduce((sum,item)=>sum+(item.price*item.qty*dur),0);
  const payload = {
    kodePesanan:'',
    noPesanan:'',
    nama,
    whatsapp:wa,
    jaminan,
    catatan,
    tanggalAmbil:formatDateForDb(tgl),
    tanggalKembali:formatDateForDb(getTanggalKembaliISO(tgl,dur)),
    durasi:dur,
    daftarItem:formatItemList(),
    total,
    waktuOrder:fmtDateIndonesia(new Date()),
    status:'Aktif'
  };
  const existingCode=(lastInvoicePayload && (lastInvoicePayload.kodePesanan || lastInvoicePayload.noPesanan)) || '';
  if(existingCode && orderPayloadFingerprint(lastInvoicePayload)===orderPayloadFingerprint(payload)){
    payload.kodePesanan=existingCode;
    payload.noPesanan=existingCode;
  }
  return payload;
}

function orderPayloadFingerprint(order){
  if(!order)return'';
  return JSON.stringify({
    nama:String(order.nama||'').trim(),
    whatsapp:String(order.whatsapp||'').trim(),
    jaminan:String(order.jaminan||'').trim(),
    catatan:String(order.catatan||'').trim(),
    tanggalAmbil:String(order.tanggalAmbil||'').trim(),
    tanggalKembali:String(order.tanggalKembali||'').trim(),
    durasi:Number(order.durasi||0),
    daftarItem:String(order.daftarItem||'').trim(),
    total:Number(order.total||0)
  });
}

function getCurrentKodePesanan(){
  const raw=(lastInvoicePayload && (lastInvoicePayload.kodePesanan || lastInvoicePayload.noPesanan)) || '';
  const normalized=String(raw||'').trim().toUpperCase();
  return /^PKB-[0-9A-Z]{3}$/.test(normalized) ? normalized : '';
}

function applyKodePesananToInvoice(kode){
  const raw=String(kode||'').trim().toUpperCase();
  const normalized=/^PKB-[0-9A-Z]{3}$/.test(raw)?raw:'';
  const wrap=document.getElementById('rcptOrderCode');
  const value=document.getElementById('rcptKodePesanan');
  if(value)value.innerText=normalized||'-';
  if(wrap)wrap.style.display=normalized?'inline-flex':'none';
}


function generateOrderNum(){
  // Kode pesanan final ditetapkan oleh backend (GAS) dengan format PKB-001 dst.
  currentOrderNum='';
  const dEl=document.getElementById('orderNumD');
  const mEl=document.getElementById('orderNumM');
  if(dEl)dEl.innerText=currentOrderNum;
  if(mEl)mEl.innerText=currentOrderNum;
  return currentOrderNum;
}

function isLocalDevHost(){
  const h=(location && location.hostname) ? String(location.hostname).toLowerCase() : '';
  return h==='127.0.0.1' || h==='localhost' || h==='::1';
}
async function clearDevServiceWorkerCache(){
  if(!('serviceWorker' in navigator)) return;
  try{
    const regs=await navigator.serviceWorker.getRegistrations();
    await Promise.all(regs.map(r=>r.unregister()));
  }catch(_err){}
  if(window.caches && typeof window.caches.keys==='function'){
    try{
      const keys=await window.caches.keys();
      await Promise.all(keys.map(k=>window.caches.delete(k)));
    }catch(_err){}
  }
}
function registerServiceWorker(){
  if(!('serviceWorker' in navigator)) return;
  if(isLocalDevHost()){
    clearDevServiceWorkerCache();
    return;
  }
  navigator.serviceWorker.register('./service-worker.js').catch(function(err){
    console.warn('Service worker gagal didaftarkan:',err);
  });
}
let viewportSyncTimer=null;
function syncMobileSheetViewport(){
  const vv=window.visualViewport;
  const vh=vv ? Math.round(vv.height) : Math.round(window.innerHeight||0);
  const vvTop=vv ? Math.max(0,Math.round(vv.offsetTop||0)) : 0;
  const root=document.documentElement;
  if(vh>0){
    root.style.setProperty('--pkb-vh',`${vh}px`);
  }
  root.style.setProperty('--pkb-vv-top',`${vvTop}px`);
}
function queueSyncMobileSheetViewport(delay){
  if(viewportSyncTimer){
    clearTimeout(viewportSyncTimer);
  }
  viewportSyncTimer=setTimeout(()=>{syncMobileSheetViewport()},delay);
}
function bindMobileSheetViewportSync(){
  syncMobileSheetViewport();
  window.addEventListener('resize',()=>queueSyncMobileSheetViewport(0),{passive:true});
  window.addEventListener('orientationchange',()=>queueSyncMobileSheetViewport(80),{passive:true});
  if(window.visualViewport){
    window.visualViewport.addEventListener('resize',()=>{
      queueSyncMobileSheetViewport(0);
      queueSyncMobileSheetViewport(90);
      queueSyncMobileSheetViewport(220);
    },{passive:true});
    window.visualViewport.addEventListener('scroll',()=>queueSyncMobileSheetViewport(0),{passive:true});
  }
}

window.onload = function(){
  registerServiceWorker();
  bindMobileSheetViewportSync();
  const hdrWa=document.querySelector('.hdr-wa');
  if(hdrWa)hdrWa.href='https://www.instagram.com/penakkemping/';
  loadManagedItemsFromStorage();

  const isCustomerPage = !!document.getElementById('itemGrid');
  const isAdminPage = !!document.getElementById('adminPanel');

  if(isCustomerPage){
    resetOrderInputsOnReload();
    generateOrderNum();
    hitungKembali();
    renderTab();
    syncDesktopToMobileForm(true);
    renderCart();
    hitungTotal();
    hitungKembali();
    bindCheckoutConfidenceWatcher();
    updateCheckoutConfidence();
    updateMobileBottomButtonState();
    positionDesktopFooter();
  }

  if(typeof updateAdminAuthButton==='function')updateAdminAuthButton();
  if(isAdminPage && typeof resetAdminForm==='function')resetAdminForm();
  if(typeof loadStockMapFromServer==='function'){
    if(isAdminPage && typeof isAdminLoggedIn==='function' && isAdminLoggedIn()){
      loadStockMapFromServer();
    }
  }
  if(isAdminPage && typeof isAdminLoggedIn==='function'){
    if(isAdminLoggedIn()){
      showAdminPanel(true);
      if(typeof resetAdminForm==='function')resetAdminForm();
      loadOrdersFromSheet();
    }else{
      showAdminPanel(false);
    }
  }
  const modalAdmLogin=document.getElementById('modalAdminLogin');
  if(modalAdmLogin){
    modalAdmLogin.addEventListener('click',function(e){if(e.target===this)closeAdminLoginModal()});
  }
  document.addEventListener('focusin',e=>{
    if(e.target && e.target.closest && e.target.closest('#cartSheet')){
      queueSyncMobileSheetViewport(0);
      queueSyncMobileSheetViewport(120);
    }
  });
  document.addEventListener('focusout',e=>{
    if(e.target && e.target.closest && e.target.closest('#cartSheet')){
      queueSyncMobileSheetViewport(0);
      queueSyncMobileSheetViewport(160);
      queueSyncMobileSheetViewport(300);
    }
  });
};

function switchTab(tab, el){
  activeTab = tab;
  activecat = 'Semua';
  catalogShowAll=false;
  filterExpanded=false;
  document.querySelectorAll('.tab-btn[data-tab]').forEach(b=>b.classList.remove('active'));
  if(el)el.classList.add('active');

  const ov=document.getElementById('orderView');
  const kp=document.getElementById('katalogPage');
  const mb=document.getElementById('mobBar');
  const si=document.getElementById('searchInput');
  const cs=document.getElementById('clearSearch');
  if(ov)ov.style.display='block';
  if(kp)kp.style.display='none';
  if(mb)mb.style.display='flex';
  if(si)si.value='';
  if(cs)cs.classList.remove('show');
  renderTab();
  positionDesktopFooter();
}

function renderKatalog(){
  const c = document.getElementById('katalogContent');
  const logoSrc = document.querySelector('.logo-img').src;
  let html = `
    <div class="katalog-header">
      <div style="display:flex;align-items:center;justify-content:center;gap:10px;margin-bottom:10px">
        <img src="${logoSrc}" style="width:44px;height:44px;border-radius:10px;object-fit:cover">
        <div style="text-align:left">
          <div style="font-size:18px;font-weight:800;color:var(--ink)">Penak Kemping BWI</div>
          <div style="font-size:10px;font-weight:600;letter-spacing:0.12em;text-transform:uppercase;color:var(--ink-4)">Rental Alat Outdoor - Banyuwangi</div>
        </div>
      </div>
      <h2>Katalog & Daftar Harga</h2>
      <p>Semua harga dalam Rupiah per hari - WA: ${WA_NUMBER_DISPLAY} - Perum GGM EF 19, Banyuwangi</p>
    </div>
  `;
  buildKatalogSections().forEach(sec => {
    html += `<div class="katalog-section"><div class="katalog-section-title">${sec.title}</div>`;
    html += `<table class="katalog-table">`;
    sec.items.forEach((item,i) => {
      html += `<tr>
        <td class="row-num">${i+1}</td>
        <td>${item.name}</td>
        ${item.desc ? `<td class="desc-cell">${item.desc}</td>` : '<td></td>'}
        <td>${fmt(item.price)}<span style="font-size:9px;font-weight:400;color:var(--ink-4)">/hari</span></td>
      </tr>`;
    });
    html += `</table></div>`;
  });
  html += `<div style="text-align:center;padding:16px 0;font-size:11px;color:var(--ink-4);border-top:1px solid var(--line);margin-top:8px">
    Harga dapat berubah sewaktu-waktu. Hubungi kami untuk konfirmasi ketersediaan.
  </div>`;
  c.innerHTML = html;
}

function renderTab(){
  if(activeTab==='catalog') allItems = [...ITEMS_SATUAN].sort((a,b)=>a.name.localeCompare(b.name,'id',{sensitivity:'base'}));
  else allItems = [...ITEMS_PAKET].sort((a,b)=>a.name.localeCompare(b.name,'id',{sensitivity:'base'}));
  buildCatFilter();
  if(!catalogFirstPaintDone){
    renderGridLoading();
    requestAnimationFrame(()=>{
      renderGrid(allItems);
      catalogFirstPaintDone=true;
    });
  }else{
    renderGrid(allItems);
  }
  positionDesktopFooter();
}

function buildCatFilter(){
  const cf = document.getElementById('catFilter');
  cf.style.display='flex';
  if(activeTab==='catalog'){
    const cats = ['Semua',...new Set(allItems.map(i=>i.cat))];
    cf.innerHTML = cats.map(c=>`<div class="cf-btn${c===activecat?' active':''}" onclick="selectCat('${c}',this)">${c}</div>`).join('');
    updateFilterRowsState();
    return;
  }
  const packageFilters = [
    {label:'Semua',value:'Semua'},
    {label:'Kemping',value:'Paket Kemping'},
    {label:'Ijen',value:'Paket Ijen'},
    {label:'Tektok',value:'Paket Tektok'},
    {label:'Masak / Grill',value:'Paket Masak / Grill'},
    {label:'Piknik',value:'Paket Piknik'},
    {label:'Kursi & Meja',value:'Paket Kursi & Meja'}
  ];
  if(activecat==='Semua'){
    // keep default
  }else if(!packageFilters.some(f=>f.value===activecat)){
    activecat='Semua';
  }
  cf.innerHTML = packageFilters
    .map(f=>`<div class="cf-btn${f.value===activecat?' active':''}" onclick="selectCat('${f.value}',this)">${f.label}</div>`)
    .join('');
  updateFilterRowsState();
}

function selectCat(cat, el){
  activecat = cat;
  catalogShowAll=false;
  document.querySelectorAll('.cf-btn').forEach(b=>b.classList.remove('active'));
  el.classList.add('active');
  applyFilter(document.getElementById('searchInput').value.toLowerCase());
}

function toggleFilterRows(){
  filterExpanded=!filterExpanded;
  updateFilterRowsState();
}

function updateFilterRowsState(){
  const cf=document.getElementById('catFilter');
  if(!cf)return;
  cf.classList.remove('collapsed','expanded','has-toggle');
  const oldToggle=cf.querySelector('.cf-toggle-btn');
  if(oldToggle)oldToggle.remove();
  const btns=[...cf.querySelectorAll('.cf-btn')];
  if(!btns.length)return;
  const rows=[...new Set(btns.map(b=>b.offsetTop))];
  if(rows.length<=2){
    cf.style.maxHeight='none';
    return;
  }
  const secondRowTop=rows[1];
  const secondRowBtns=btns.filter(b=>b.offsetTop===secondRowTop);
  const secondRowHeight=secondRowBtns.length?Math.max(...secondRowBtns.map(b=>b.offsetHeight)):26;
  const collapsedHeight=secondRowTop+secondRowHeight+2;
  cf.style.setProperty('--cf-collapsed-h',`${collapsedHeight}px`);
  cf.classList.add('has-toggle');
  cf.classList.add(filterExpanded?'expanded':'collapsed');
  cf.style.maxHeight=filterExpanded?`${cf.scrollHeight+6}px`:`${collapsedHeight}px`;
  const toggle=document.createElement('button');
  toggle.type='button';
  toggle.className='cf-toggle-btn';
  if(filterExpanded)toggle.classList.add('expanded');
  toggle.setAttribute('aria-label',filterExpanded?'Tampilkan lebih sedikit filter':'Tampilkan filter lainnya');
  toggle.innerHTML='<i class="fas fa-chevron-down"></i>';
  toggle.onclick=toggleFilterRows;
  cf.appendChild(toggle);
}

function filterItems(){
  const q = document.getElementById('searchInput').value.toLowerCase();
  document.getElementById('clearSearch').classList.toggle('show',q.length>0);
  applyFilter(q);
}
function clearSearch(){
  document.getElementById('searchInput').value='';
  document.getElementById('clearSearch').classList.remove('show');
  applyFilter('');
}
const CATEGORY_SEARCH_ALIASES = {
  'Carrier / Tas': 'tas keril ransel',
  'Hydropack / Daypack': 'tas hydropack daypack',
  'Topi / Kupluk': 'topi kupluk beanie',
  'Perlengkapan Camping': 'kemping camping'
};
function matchesSearchQuery(item, q){
  const tokens = String(q || '').trim().toLowerCase().split(/\s+/).filter(Boolean);
  if(!tokens.length) return true;
  const cat = item.cat || '';
  const alias = CATEGORY_SEARCH_ALIASES[cat] || '';
  const haystack = `${item.name || ''} ${item.desc || ''} ${cat} ${alias}`.toLowerCase();
  return tokens.every(token => haystack.includes(token));
}
function applyFilter(q){
  let filtered = allItems;
  if(activecat!=='Semua') filtered=filtered.filter(i=>i.cat===activecat);
  if(q && q.trim()) filtered=filtered.filter(i=>matchesSearchQuery(i, q));
  renderGrid(filtered);
}

function getCatalogPreviewLimit(){
  const grid=document.getElementById('itemGrid');
  const width=(grid && grid.clientWidth) ? grid.clientWidth : window.innerWidth;
  const approxCardWidth=179;
  const col=Math.max(1,Math.floor((width+9)/approxCardWidth));
  return col*CATALOG_INITIAL_ROWS;
}
function renderCatalogExpandAction(totalCount,shownCount){
  const wrap=document.getElementById('catalogExpandWrap');
  if(!wrap)return;
  if((activeTab!=='catalog' && activeTab!=='package')){
    wrap.innerHTML='';
    return;
  }
  const hasMore=shownCount<totalCount;
  if(hasMore){
    wrap.innerHTML='<button class="catalog-expand-btn" type="button" onclick="showAllCatalogItems()">Tampilkan Semua</button>';
    return;
  }
  if(catalogShowAll && totalCount>getCatalogPreviewLimit()){
    wrap.innerHTML='<button class="catalog-expand-btn" type="button" onclick="showLessCatalogItems()">Tampilkan Sedikit</button>';
    return;
  }
  wrap.innerHTML='';
}
function showAllCatalogItems(){
  catalogShowAll=true;
  applyFilter((document.getElementById('searchInput').value||'').toLowerCase());
}
function showLessCatalogItems(){
  catalogShowAll=false;
  applyFilter((document.getElementById('searchInput').value||'').toLowerCase());
}
function requestCartUiRefresh(){
  if(cartUiRaf!==null)cancelAnimationFrame(cartUiRaf);
  cartUiRaf=requestAnimationFrame(()=>{
    renderCart();
    updateGridHighlight();
    hitungTotal();
    updateCheckoutConfidence();
    cartUiRaf=null;
  });
}

const CATEGORY_THUMB_SVGS = {
  'Tenda': `<svg viewBox="0 0 160 120" class="item-thumb-svg" aria-hidden="true"><rect width="160" height="120" fill="#FFF1F2"/><path d="M24 96 L80 24 L136 96 Z" fill="#FECDD3" stroke="#C8102E" stroke-width="3" stroke-linejoin="round"/><path d="M80 24 L80 96 M60 96 L80 58 L100 96" fill="none" stroke="#C8102E" stroke-width="2.4" stroke-linecap="round"/><line x1="16" y1="96" x2="144" y2="96" stroke="#94A3B8" stroke-width="2.5" stroke-linecap="round"/></svg>`,
  'Carrier / Tas': `<svg viewBox="0 0 160 120" class="item-thumb-svg" aria-hidden="true"><rect width="160" height="120" fill="#FFF1F2"/><rect x="52" y="22" width="56" height="74" rx="13" fill="#FECDD3" stroke="#C8102E" stroke-width="3"/><path d="M62 22 V15 C62 12 98 12 98 15 V22" fill="none" stroke="#C8102E" stroke-width="3"/><rect x="61" y="45" width="38" height="22" rx="5" fill="#FFFFFF" stroke="#C8102E" stroke-width="2.2"/><line x1="52" y1="38" x2="108" y2="38" stroke="#C8102E" stroke-width="2.2"/></svg>`,
  'Hydropack / Daypack': `<svg viewBox="0 0 160 120" class="item-thumb-svg" aria-hidden="true"><rect width="160" height="120" fill="#F0F9FF"/><path d="M56 26 C56 20 104 20 104 26 L112 86 C112 96 48 96 48 86 Z" fill="#BAE6FD" stroke="#0284C7" stroke-width="3"/><path d="M80 42 C80 42 68 57 68 66 a12 12 0 0 0 24 0 c0-9-12-24-12-24z" fill="#38BDF8" stroke="#0284C7" stroke-width="2.2"/></svg>`,
  'Jaket / Gorpcore': `<svg viewBox="0 0 160 120" class="item-thumb-svg" aria-hidden="true"><rect width="160" height="120" fill="#ECFDF5"/><path d="M56 24 L32 40 L42 60 L56 50 V96 H104 V50 L118 60 L128 40 L104 24 L90 31 H70 Z" fill="#A7F3D0" stroke="#059669" stroke-width="3" stroke-linejoin="round"/><line x1="80" y1="31" x2="80" y2="96" stroke="#059669" stroke-width="2.2"/></svg>`,
  'Baselayer': `<svg viewBox="0 0 160 120" class="item-thumb-svg" aria-hidden="true"><rect width="160" height="120" fill="#F0FDFA"/><path d="M58 24 L30 38 L38 56 L56 48 V96 H104 V48 L122 56 L130 38 L102 24 C95 31 65 31 58 24 Z" fill="#99F6E4" stroke="#0D9488" stroke-width="3" stroke-linejoin="round"/></svg>`,
  'Celana': `<svg viewBox="0 0 160 120" class="item-thumb-svg" aria-hidden="true"><rect width="160" height="120" fill="#F8FAFC"/><path d="M52 22 H108 L114 98 H88 L80 56 L72 98 H46 Z" fill="#CBD5E1" stroke="#475569" stroke-width="3" stroke-linejoin="round"/><line x1="52" y1="34" x2="108" y2="34" stroke="#475569" stroke-width="2.2"/></svg>`,
  'Topi / Kupluk': `<svg viewBox="0 0 160 120" class="item-thumb-svg" aria-hidden="true"><rect width="160" height="120" fill="#FEFCE8"/><path d="M44 74 C44 46 60 32 80 32 C100 32 116 46 116 74 Z" fill="#FDE047" fill-opacity="0.55" stroke="#CA8A04" stroke-width="3"/><rect x="34" y="72" width="92" height="14" rx="7" fill="#FEF08A" stroke="#CA8A04" stroke-width="3"/></svg>`,
  'Sepatu Gunung': `<svg viewBox="0 0 160 120" class="item-thumb-svg" aria-hidden="true"><rect width="160" height="120" fill="#FFFBEB"/><path d="M36 82 H124 V72 C124 64 102 61 88 48 L78 32 H48 V70 L36 82 Z" fill="#FDE68A" stroke="#D97706" stroke-width="3" stroke-linejoin="round"/><line x1="34" y1="90" x2="126" y2="90" stroke="#D97706" stroke-width="3.5" stroke-dasharray="8 5"/></svg>`,
  'Aksesoris': `<svg viewBox="0 0 160 120" class="item-thumb-svg" aria-hidden="true"><rect width="160" height="120" fill="#EEF2FF"/><circle cx="80" cy="56" r="24" fill="#C7D2FE" stroke="#4F46E5" stroke-width="3"/><circle cx="80" cy="56" r="10" fill="#FFFFFF" stroke="#4F46E5" stroke-width="2.5"/><path d="M42 56 H56 M104 56 H118" stroke="#4F46E5" stroke-width="3" stroke-linecap="round"/></svg>`,
  'Perlengkapan Camping': `<svg viewBox="0 0 160 120" class="item-thumb-svg" aria-hidden="true"><rect width="160" height="120" fill="#F5F3FF"/><rect x="36" y="38" width="88" height="46" rx="18" fill="#DDD6FE" stroke="#7C3AED" stroke-width="3"/><path d="M56 38 V84 M76 38 V84 M96 38 V84" stroke="#7C3AED" stroke-width="2.2" stroke-opacity="0.6"/></svg>`,
  'Peralatan Masak': `<svg viewBox="0 0 160 120" class="item-thumb-svg" aria-hidden="true"><rect width="160" height="120" fill="#FEF2F2"/><rect x="44" y="56" width="72" height="32" rx="7" fill="#FECACA" stroke="#DC2626" stroke-width="3"/><path d="M64 46 C64 38 72 32 80 24 C88 32 96 38 96 46 C96 52 88 56 80 56 C72 56 64 52 64 46 Z" fill="#FDBA74" stroke="#EA580C" stroke-width="2.4"/></svg>`,
  'Paket': `<svg viewBox="0 0 160 120" class="item-thumb-svg" aria-hidden="true"><rect width="160" height="120" fill="#FFF1F2"/><rect x="40" y="28" width="80" height="64" rx="10" fill="#FECDD3" stroke="#C8102E" stroke-width="3"/><path d="M40 50 H120 M80 28 V92" stroke="#C8102E" stroke-width="2.4"/><circle cx="80" cy="50" r="6.5" fill="#C8102E"/></svg>`
};
function getCategoryThumbSvg(cat){
  const key = String(cat||'').trim();
  if(CATEGORY_THUMB_SVGS[key]) return CATEGORY_THUMB_SVGS[key];
  if(key.toLowerCase().includes('paket')) return CATEGORY_THUMB_SVGS['Paket'];
  return CATEGORY_THUMB_SVGS['Tenda'];
}
function renderItemThumb(item){
  const fallbackSvg = getCategoryThumbSvg(item && item.cat);
  const imgUrl = String((item && (item.img || item.photo)) || '').trim();
  if(imgUrl){
    return `<img class="item-thumb-img" src="${escapeHtml(imgUrl)}" alt="${escapeHtml(item.name||'')}" loading="lazy" decoding="async" onerror="this.style.display='none';if(this.nextElementSibling)this.nextElementSibling.style.display='block'"><div class="item-thumb-fallback" style="display:none">${fallbackSvg}</div>`;
  }
  return fallbackSvg;
}
function renderGrid(items){
  const g = document.getElementById('itemGrid');
  if(!g)return;
  const searchEl = document.getElementById('searchInput');
  const rawQuery=(searchEl ? searchEl.value : '').trim();
  let shownItems=items;
  if((activeTab==='catalog' || activeTab==='package') && !catalogShowAll && !rawQuery){
    shownItems=items.slice(0,getCatalogPreviewLimit());
  }
  const countLabel = document.getElementById('catalogCountLabel');
  if(countLabel){
    countLabel.innerHTML = `Menampilkan <strong>${shownItems.length}</strong> dari <strong>${items.length}</strong> item siap sewa`;
  }
  if(shownItems.length===0){
    g.innerHTML=`<div class="no-results"><i class="fas fa-magnifying-glass"></i>Tidak ditemukan</div>`;
    renderCatalogExpandAction(items.length,shownItems.length);
    return;
  }
  const isPkg=(activeTab==='package');
  const isNoPhotoMode=document.body.classList.contains('mode-ringan-body') || !!document.getElementById('adminStoreSection');
  g.innerHTML=shownItems.map((item,idx)=>{
    const inCart=cart.find(c=>c.id===item.id);
    const stockStatus=getStockStatusById(item.id);
    const unavailable=stockStatus!=='tersedia';
    const stockTag=stockStatus==='habis'?'Habis':(stockStatus==='maintenance'?'Maintenance':'Ready');
    const stockCls=stockStatus==='tersedia'?'ready':stockStatus;
    const isFirstRender=!animatedItemIds.has(item.id);
    if(isFirstRender)animatedItemIds.add(item.id);
    const animClass=isFirstRender?' animate-in':'';
    const animDelay=isFirstRender?` style="animation-delay:${idx*0.02}s"`:'';
    const ctaHtml = unavailable
      ? `<span class="item-cta-disabled">${stockTag}</span>`
      : inCart
        ? `<div class="item-stepper" onclick="event.stopPropagation()">
             <button type="button" class="item-step-btn" onclick="changeQty('${item.id}',-1)" aria-label="Kurangi">-</button>
             <span class="item-step-val">${inCart.qty}</span>
             <button type="button" class="item-step-btn" onclick="changeQty('${item.id}',1)" aria-label="Tambah">+</button>
           </div>`
        : `<button type="button" class="item-cta-btn" onclick="event.stopPropagation();toggleItem('${item.id}')">+ Sewa</button>`;

    if(isNoPhotoMode){
      return `<div class="item-card compact${animClass}${inCart?' in-cart':''}${unavailable?' unavailable':''}" onclick="toggleItem('${item.id}')"${animDelay} data-id="${item.id}">
        <div class="item-card-body">
          <div class="item-compact-top">
            <div class="item-cat-badge">${escapeHtml(item.cat)}</div>
            ${stockStatus!=='tersedia'?`<span class="item-stock-inline ${stockCls}">${stockTag}</span>`:(isPkg?'<span class="item-pkg-inline">PAKET</span>':'')}
          </div>
          <div class="item-name">${escapeHtml(item.name)}</div>
          ${item.desc?`<div class="item-desc">${escapeHtml(item.desc.substring(0,55))}${item.desc.length>55?'...':''}</div>`:''}
          <div class="item-card-foot">
            <div class="item-price">${fmt(item.price)}<span class="item-price-sub">/hr</span></div>
            ${ctaHtml}
          </div>
        </div>
      </div>`;
    }

    return `<div class="item-card${animClass}${inCart?' in-cart':''}${unavailable?' unavailable':''}" onclick="toggleItem('${item.id}')"${animDelay} data-id="${item.id}">
      <div class="item-thumb">
        ${renderItemThumb(item)}
        <span class="item-stock-tag ${stockCls}">${stockTag}</span>
        ${isPkg?'<span class="item-pkg-badge">PAKET</span>':''}
      </div>
      <div class="item-card-body">
        <div class="item-cat-badge">${escapeHtml(item.cat)}</div>
        <div class="item-name">${escapeHtml(item.name)}</div>
        ${item.desc?`<div class="item-desc">${escapeHtml(item.desc.substring(0,55))}${item.desc.length>55?'...':''}</div>`:''}
        <div class="item-card-foot">
          <div class="item-price">${fmt(item.price)}<span class="item-price-sub">/hr</span></div>
          ${ctaHtml}
        </div>
      </div>
    </div>`;
  }).join('');
  renderCatalogExpandAction(items.length,shownItems.length);
}

function toggleItem(id){
  const item=[...ITEMS_SATUAN,...ITEMS_PAKET,...ITEMS_PIKNIK].find(i=>i.id===id);
  if(!item)return;
  animateItemTap(id);
  const stockStatus=getStockStatusById(id);
  if(stockStatus==='habis'){toast(`${item.name} sedang habis`);return}
  if(stockStatus==='maintenance'){toast(`${item.name} sedang maintenance`);return}
  const idx=cart.findIndex(c=>c.id===id);
  if(idx>=0){
    cart.splice(idx,1);
  }else{
    cart.push({...item,qty:1});
  }
  bumpBadge();
  requestCartUiRefresh();
  saveOrderDraft();
}
function animateItemTap(id){
  const card=document.querySelector(`.item-card[data-id="${id}"]`);
  if(!card)return;
  card.classList.remove('tap-pop');
  requestAnimationFrame(()=>{
    card.classList.add('tap-pop');
    setTimeout(()=>card.classList.remove('tap-pop'),150);
  });
}

function changeQty(id,delta){
  const idx=cart.findIndex(c=>c.id===id);
  if(idx<0)return;
  cart[idx].qty+=delta;
  if(cart[idx].qty<=0)cart.splice(idx,1);
  requestCartUiRefresh();
  saveOrderDraft();
}
function removeItem(id){
  cart=cart.filter(c=>c.id!==id);
  requestCartUiRefresh();
  saveOrderDraft();
}
function updateGridHighlight(){
  if(document.getElementById('itemGrid')){
    applyFilter((document.getElementById('searchInput')?.value||'').toLowerCase());
  }
}

function renderCart(){
  const renderHash=JSON.stringify(cart.map(item=>({id:item.id,qty:item.qty,price:item.price})));
  if(renderHash===lastCartRenderHash)return;
  lastCartRenderHash=renderHash;
  const empty=`<div class="cart-empty"><div class="cart-empty-icon"><i class="fas fa-tent"></i></div><p>Keranjang kosong</p><small>Klik item untuk menambah</small></div>`;
  const itemsHTML=cart.length===0?empty:cart.map(item=>`
    <div class="cart-item" data-id="${item.id}">
      <div class="ci-info">
        <div class="ci-name">${item.name}</div>
        <div class="ci-price-row"><span class="ci-unit">${fmt(item.price)}/hari</span><span style="color:var(--ink-4)">-</span><span class="ci-sub">${fmt(item.price*item.qty)}/hari</span></div>
      </div>
      <div class="ci-qty">
        <button class="qty-btn" onclick="changeQty('${item.id}',-1)"><i class="fas fa-minus" style="font-size:7px"></i></button>
        <span class="qty-val">${item.qty}</span>
        <button class="qty-btn" onclick="changeQty('${item.id}',1)"><i class="fas fa-plus" style="font-size:7px"></i></button>
      </div>
      <button class="ci-del" onclick="removeItem('${item.id}')"><i class="fas fa-trash-can"></i></button>
    </div>`).join('');

  const cartListDEl=document.getElementById('cartListD');
  const cartListMEl=document.getElementById('cartListM');
  if(cartListDEl)cartListDEl.innerHTML=itemsHTML;
  if(cartListMEl)cartListMEl.innerHTML=cart.length===0?
    `<div class="cart-empty"><div class="cart-empty-icon"><i class="fas fa-tent"></i></div><p>Belum ada item</p><small>Pilih item dari katalog untuk mulai order</small></div>`:
    cart.map(item=>`
    <div class="cart-item" data-id="${item.id}">
      <div class="ci-info">
        <div class="ci-name">${item.name}</div>
        <div class="ci-price-row"><span class="ci-unit">${fmt(item.price)}/hari</span><span style="color:var(--ink-4)">-</span><span class="ci-sub">${fmt(item.price*item.qty)}/hari</span></div>
      </div>
      <div class="ci-qty">
        <button class="qty-btn" onclick="changeQty('${item.id}',-1)"><i class="fas fa-minus" style="font-size:7px"></i></button>
        <span class="qty-val">${item.qty}</span>
        <button class="qty-btn" onclick="changeQty('${item.id}',1)"><i class="fas fa-plus" style="font-size:7px"></i></button>
      </div>
      <button class="ci-del" onclick="removeItem('${item.id}')"><i class="fas fa-trash-can"></i></button>
    </div>`).join('');
  positionDesktopFooter();
}

function bumpBadge(){
  const b=document.getElementById('cartBadgeD');
  b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump');
  setTimeout(()=>b.classList.remove('bump'),300);
}

function hitungTotal(){
  const durEl=document.getElementById('durasiSewa');
  let dur=(durEl?parseInt(durEl.value,10):1)||1;
  if(dur<1)dur=1;
  let subtotal=cart.reduce((s,i)=>s+i.price*i.qty,0);
  let total=subtotal*dur;
  const cnt=cart.reduce((s,i)=>s+i.qty,0);
  const setTxt=(id,val)=>{const el=document.getElementById(id);if(el)el.innerText=val};
  setTxt('cartBadgeD',cnt);
  setTxt('cartBadgeMob',cnt);
  setTxt('subtotalD',fmt(subtotal));
  setTxt('totalPerHariD',fmt(total));
  setTxt('grandTotalD',fmt(total));
  setTxt('grandTotalMob',fmt(total));
  setTxt('grandTotalMSheet',fmt(total));
  setTxt('subtotalM',fmt(subtotal));
  setTxt('durInfoD',dur);
  setTxt('totalPerHariM',fmt(total));
  setTxt('durInfoM',dur);
  setTxt('durInfoMTotal',dur);
  document.querySelectorAll('.dur-chips .dc').forEach(chip=>{
    chip.classList.toggle('active',chip.textContent.trim()===`${dur}H`);
  });
  positionDesktopFooter();
  updateCheckoutConfidence();
}

function hitungKembali(){
  const tglEl=document.getElementById('tglPesan');
  const durEl=document.getElementById('durasiSewa');
  const tgl=tglEl?tglEl.value:'';
  let dur=(durEl?parseInt(durEl.value,10):1)||1;
  if(dur<1)dur=1;
  if(tgl){
    const d=new Date(tgl+'T00:00:00');
    d.setDate(d.getDate()+dur);
    const str=fmtDateIndonesia(d);
    const kd=document.getElementById('tglKembaliD');
    const km=document.getElementById('tglKembaliM');
    const pm=document.getElementById('tglPesanM');
    const dm=document.getElementById('durasiM');
    if(kd)kd.innerText=str;
    if(km)km.innerText=str;
    if(pm)pm.value=tgl;
    if(dm)dm.value=dur;
  }
}
function syncFromMobile(){
  const tgl=document.getElementById('tglPesanM').value;
  const durRaw=document.getElementById('durasiM').value;
  document.getElementById('tglPesan').value=tgl;
  if(String(durRaw).trim()===''){
    hitungKembali();
    saveOrderDraft();
    return;
  }
  const dur=Math.max(1,parseInt(durRaw,10)||1);
  document.getElementById('durasiM').value=String(dur);
  document.getElementById('durasiSewa').value=String(dur);
  hitungTotal();hitungKembali();
  updateCheckoutConfidence();
  saveOrderDraft();
}
function normalizeMobileDuration(){
  const inp=document.getElementById('durasiM');
  if(!inp)return;
  const raw=String(inp.value||'').trim();
  if(!raw){
    inp.value='1';
  }
  const dur=Math.max(1,parseInt(inp.value,10)||1);
  inp.value=String(dur);
  document.getElementById('durasiSewa').value=String(dur);
  hitungTotal();
  hitungKembali();
  updateCheckoutConfidence();
  saveOrderDraft();
}
function changeMobileDuration(delta){
  const inp=document.getElementById('durasiM');
  if(!inp)return;
  const current=Math.max(1,parseInt(inp.value,10)||1);
  const next=Math.max(1,current+delta);
  inp.value=String(next);
  syncFromMobile();
}
function setDur(n){
  const ds=document.getElementById('durasiSewa');
  const dm=document.getElementById('durasiM');
  if(ds)ds.value=n;
  if(dm)dm.value=n;
  hitungTotal();hitungKembali();
  updateCheckoutConfidence();
  saveOrderDraft();
}

function openCartSheet(){
  document.getElementById('cartSheet').classList.add('open');
  document.getElementById('sheetOv').classList.add('open');
  document.body.style.overflow='hidden';
  syncDesktopToMobileForm(false);
  queueSyncMobileSheetViewport(0);
  queueSyncMobileSheetViewport(120);
  updateMobileBottomButtonState();
  updateCheckoutConfidence();
  saveOrderDraft();
}
function handleMobileOrderCTA(){
  openCartSheet();
}
function handleMobileBottomAction(){
  if(isSubmittingOrder)return;
  if(isCartSheetOpen()){
    tampilRingkasan();
    return;
  }
  openCartSheet();
}
function closeCartSheet(){
  const sheet=document.getElementById('cartSheet');
  const ov=document.getElementById('sheetOv');
  if(!sheet && !ov)return;
  const wasOpen=isCartSheetOpen();
  if(sheet)sheet.classList.remove('open');
  if(ov)ov.classList.remove('open');
  document.body.style.overflow='';
  if(wasOpen){
    syncMobileToDesktopForm();
  }
  queueSyncMobileSheetViewport(0);
  queueSyncMobileSheetViewport(120);
  updateMobileBottomButtonState();
  updateCheckoutConfidence();
  saveOrderDraft();
}
function positionDesktopFooter(){
  const footer=document.getElementById('panelFooterD');
  if(!footer)return;
  footer.classList.remove('panel-footer-floating');
  footer.style.left='';
  footer.style.width='';
}

async function tampilRingkasan(){
  if(isSubmittingOrder)return;
  const nama=getNamaPemesan();
  const wa=getWaPemesan();
  const jaminan=getJaminanPemesan();
  const catatan=getCatatanPemesan();
  
  // Validasi nama
  if(!nama || nama.trim().length < 3){
    toast('Nama minimal 3 karakter');
    return;
  }
  if(nama.length > 100){
    toast('Nama maksimal 100 karakter');
    return;
  }
  
  // Validasi WhatsApp jika diisi
  if(wa && !/^(08|62)[0-9]{8,12}$/.test(wa.replace(/\D/g, ''))){
    toast('Nomor WhatsApp tidak valid (08xxx atau 62xxx)');
    return;
  }
  
  // Validasi durasi
  const dur = parseInt(document.getElementById('durasiSewa').value)||1;
  if(dur < 1 || dur > 365 || isNaN(dur)){
    toast('Durasi harus 1-365 hari');
    return;
  }
  
  // Validasi tanggal
  const tgl=document.getElementById('tglPesan').value;
  if(!tgl){
    toast('Tanggal ambil wajib diisi');
    return;
  }
  const tglDate = new Date(tgl+'T00:00:00');
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if(tglDate < today){
    toast('Tanggal ambil tidak boleh di masa lalu');
    return;
  }
  
  if(cart.length===0){toast('Pilih minimal 1 item terlebih dahulu');return}
  isSubmittingOrder=true;
  setSubmitLoading(true);
  try{
    closeCartSheet();

    const tgl=document.getElementById('tglPesan').value;
    const dur=parseInt(document.getElementById('durasiSewa').value)||1;
    const kembali=document.getElementById('tglKembaliD').innerText;

    document.getElementById('rcptDate').innerText=fmtDateIndonesia(new Date());
    applyKodePesananToInvoice(getCurrentKodePesanan());
    document.getElementById('rcptNama').innerText=nama;
    document.getElementById('rcptWA').innerText=wa||'-';
    document.getElementById('rcptJaminan').innerText=jaminan||'-';
    const rcptNote=document.getElementById('rcptCatatan');
    if(rcptNote)rcptNote.innerText=catatan||'-';
    document.getElementById('rcptAmbil').innerText=fmtDateIndonesia(tgl);
    document.getElementById('rcptKembali').innerText=kembali;
    document.getElementById('rcptDurasi').innerText=dur;
    document.getElementById('rcptDurRow').innerText=dur;

    const tbody=document.getElementById('rcptTbody');
    tbody.innerHTML='';
    let subtotal=0;
    cart.forEach(item=>{
      const sub=item.price*item.qty*dur;
      subtotal+=sub;
      const tr=document.createElement('tr');
      tr.innerHTML=`<td>${item.name}</td><td>${fmt(item.price)}</td><td>${item.qty}</td><td>${fmt(sub)}</td>`;
      tbody.appendChild(tr);
    });
    const perHari=cart.reduce((s,i)=>s+i.price*i.qty,0);
    document.getElementById('rcptSubtotal').innerText=fmt(perHari);
    document.getElementById('rcptGrandTotal').innerText=fmt(subtotal);
    document.getElementById('modalRingkasan').classList.add('show');
    document.body.style.overflow='hidden';

    const payload=buildCurrentOrderPayload();
    lastInvoicePayload=payload;
    updateInvoiceDbButton();
    saveOrderDraft();
  }finally{
    isSubmittingOrder=false;
    setSubmitLoading(false);
  }
}

function tutupModal(){
  document.getElementById('modalRingkasan').classList.remove('show');
  document.body.style.overflow='';
}
document.getElementById('modalRingkasan').addEventListener('click',function(e){if(e.target===this)tutupModal()});

function kirimWA(){
  const nama=getNamaPemesan();
  const wa=getWaPemesan();
  const jaminan=getJaminanPemesan();
  const catatan=getCatatanPemesan();
  const tgl=document.getElementById('tglPesan').value;
  const dur=parseInt(document.getElementById('durasiSewa').value)||1;
  const kembali=document.getElementById('tglKembaliD').innerText;

  let t=`*PESAN ALAT - PENAK KEMPING BWI*\n==============================\n`;
  const kode=getCurrentKodePesanan();
  if(kode){t+=`*Kode Pesanan:* ${kode}\n`;}
  t+=`*Nama:* ${nama||'-'}\n`;
  t+=`*WhatsApp:* ${wa||'-'}\n`;
  t+=`*Jaminan:* ${jaminan||'-'}\n`;
  if(catatan){t+=`*Catatan:* ${catatan}\n`;}
  t+=`*Tgl Ambil:* ${fmtDateIndonesia(tgl)}\n`;
  t+=`*Tgl Kembali:* ${kembali}\n`;
  t+=`*Durasi:* ${dur} Hari\n\n`;
  t+=`*Daftar Pesanan:*\n`;
  cart.forEach((item,idx)=>{t+=`${idx+1}. ${item.name} x${item.qty} - ${fmt(item.price*item.qty)}/hari\n`});
  const perHari=cart.reduce((s,i)=>s+i.price*i.qty,0);
  t+=`\n*Total Semua:* ${fmt(perHari*dur)}\n`;
  t+=`(${fmt(perHari)}/hari x ${dur} hari)\n\n`;
  t+=`Mohon konfirmasinya, terima kasih.`;
  window.open(`https://wa.me/${WA_NUMBER_INTERNATIONAL}?text=${encodeURIComponent(t)}`,'_blank');
}

document.addEventListener('keydown',e=>{if(e.key==='Escape'){tutupModal();closeCartSheet();if(typeof closeAdminLoginModal==='function')closeAdminLoginModal();if(typeof tutupKonfirmasiPesan==='function')tutupKonfirmasiPesan();if(typeof tutupOrderSuccess==='function')tutupOrderSuccess()}});
window.addEventListener('resize',()=>{
  queueSyncMobileSheetViewport(0);
  queueSyncMobileSheetViewport(120);
  updateFilterRowsState();
  if(document.getElementById('itemGrid') && (activeTab==='catalog' || activeTab==='package') && !catalogShowAll){
    applyFilter((document.getElementById('searchInput')?.value||'').toLowerCase());
  }
});
