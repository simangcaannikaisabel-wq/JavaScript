function Score() {
        let FTal = parseFloat(document.getElementById('FTal').value);
        let FProd = parseFloat(document.getElementById('FProd').value);
        let FGown = parseFloat(document.getElementById('FGown').value);
        let STal = parseFloat(document.getElementById('STal').value);
        let SProd = parseFloat(document.getElementById('SProd').value);
        let SGown = parseFloat(document.getElementById('SGown').value);
        let TTal = parseFloat(document.getElementById('TTal').value);
        let TProd = parseFloat(document.getElementById('TProd').value);
        let TGown = parseFloat(document.getElementById('TGown').value);
        
     let FT = FTal * 0.30;
     let FP = FProd * 0.20;
     let FG = FGown * 0.50;
     let Fsum = FT + FP + FG;
     alert("The Average of Contestant No.1: " + Fsum )
     console.log("The Average of Contestant No.1: " + Fsum)
     let ST = STal * 0.30;
     let SP = SProd * 0.20;
     let SG = SGown * 0.50;
     let Ssum = ST + SP + SG;
     alert("The Average of Contestant No.2: " + Ssum )
     console.log("The Average of Contestant No.2: " + Ssum)
     let TT = TTal * 0.30;
     let TP = TProd * 0.20;
     let TG = TGown * 0.50;
     let Tsum = TT + TP + TG;
     alert("The Average of Contestant No.3: " + Tsum )
     console.log("The Average of Contestant No.3: " + Tsum)
     
     if (Fsum > Ssum && Fsum > Tsum) {
        console.log("Fisrt Place Contestant No.1 - Score:  " + Fsum)
        alert("Fisrt Place Contestant No.1 - Score:  " + Fsum)
        if (Ssum > Tsum) {
        console.log("Second Place Contestant No.2 - Score:  " + Ssum)
        alert("Second Place Contestant No.2 - Score:  " + Ssum)
     
        console.log("Third Place Contestant No.3 - Score:  " + Tsum)
        alert("Third Place Contestant No.3 - Score:  " + Tsum)
        } else {
        console.log("Second Place Contestant No.3 - Score:  " + Tsum)
        alert("Second Place Contestant No.3 - Score:  " + Tsum)
        
        console.log("Third Place Contestant No.2 - Score:  " + Ssum)
        alert("Third Place Contestant No.2 - Score:  " + Ssum)
        
        }
      } 
      else if (Ssum > Fsum && Ssum > Tsum) {
        console.log("Fisrt Place Contestant No.2 - Score:  " + Ssum)
        alert("Fisrt Place Contestant No.2 - Score:  " + Ssum)

        if (Fsum > Tsum) {
        console.log("Second Place Contestant No.1 - Score:  " + Fsum)
        alert("Second Place Contestant No.1 - Score:  " + Fsum)
        
        console.log("Third Place Contestant No.3 - Score:  " + Tsum)
        alert("Third Place Contestant No.3 - Score:  " + Tsum)
        
        } else {
  
        console.log("Second Place Contestant No.3 - Score:  " + Tsum)
        alert("Second Place Contestant No.3 - Score:  " + Tsum)
        
        console.log("Third Place Contestant No.1 - Score:  " + Fsum)
        alert("Third Place Contestant No.1 - Score:  " + Fsum)
        
       }
      } 
      else {
        console.log("First Place Contestant No.3 - Score:  " + Tsum)
        alert("First Place Contestant No.3 - Score:  " + Tsum)
        
        if (Fsum > Ssum) {
        console.log("Second Place Contestant No.1 - Score:  " + Fsum)
        alert("Second Place Contestant No.1 - Score:  " + Fsum)
        
        console.log("Third Place Contestant No.2 - Score:  " + Ssum)
        alert("Third Place Contestant No.2 - Score:  " + Ssum)
        } else {
        console.log("Second Place Contestant No.2 - Score:  " + Ssum)
        alert("Second Place Contestant No.2 - Score:  " + Ssum)
        console.log("Third Place Contestant No.1 - Score:  " + Fsum)
        alert("Third Place Contestant No.1 - Score:  " + Fsum)
        
        }

      }
     
     
}
    
    