---
layout: default
permalink: /Density_Plot
tags:
- plots
- r
title: Density Plot
---
## Density Plot
It's like a [Histogram](Histogram), but smoothed out
- The smooting is done with Kernels 
- So it's an estimation of the [Probability Density Function](Probability_Density_Function) of the underlying variable


### With [Histogram](Histogram)```
hist(pData$AGEP, breaks=12, col="red", prob=T)
dens = density(pData$AGEP, adjust=2) 
lines(dens, col="blue", lwd=2)
```
- <img src="https://raw.githubusercontent.com/alexeygrigorev/wiki-figures/master/crs/da/density-hist.png" alt="Image"> [link](http://stackoverflow.com/q/1497539/861423)


### Without Histogram
```
dens = density(pData$AGEP)
plot(dens, lwd=3, col="blue")
```

- <img src="https://raw.githubusercontent.com/alexeygrigorev/wiki-figures/master/crs/da/density-plots.png" alt="Image">


## Bivariate Analysis
- this plot can also be used with two variables
- <img src="https://raw.githubusercontent.com/alexeygrigorev/wiki-figures/master/crs/da/density-2vars.png" alt="Image">
- it is more convenient than Histograms for doing that 
- since it uses plot, not bars

```
densM = density(pData$AGEP[which(pData$SEX==1)])
densF = density(pData$AGEP[which(pData$SEX==2)])
plot(densM, lwd=3, col="blue")
lines(densF, lwd=3, col="orange")
```


## See Also
- [Histogram](Histogram)
- [Box Plot](Box_Plot)
- [Plots](Plots)

## Links
- http://en.wikipedia.org/wiki/Density_estimation

## Sources
- [Data Analysis (coursera)](Data_Analysis_%28coursera%29)
