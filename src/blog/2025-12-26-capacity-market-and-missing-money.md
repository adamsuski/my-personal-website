---
title: "Can a capacity market fix the missing money after 2030?"
date: 2025-12-26
lang: en
summary: "Price caps leave some power plants and storage short of the money they need. A capacity market can make up most of it, but it gets harder to set up as emissions approach zero."
pair: rynek-mocy-po-2030-roku
---
Based on [Missing Money and Market-Based Adequacy in Deeply Decarbonized Power Systems with Long-Duration Energy Storage](https://ieeexplore.ieee.org/document/11316365) ([free version](https://arxiv.org/abs/2508.20913)), written with Elina Spyrou and Richard Green.

Picture a power plant needed only when demand is very high and there is no wind. In a few hours it has to earn enough for the whole year. That can work, because prices shoot up when electricity is scarce. Most markets limit how high they can go, though, and the European day-ahead market has [a common maximum price](https://www.omie.es/sites/default/files/2026-02/acer-decision-02-2026-on-harmonised-maximum-and-minimum-clearing-price-for-day-ahead.pdf). What a plant loses because of such a limit is known as missing money.

A capacity market is meant to make up for it. It pays plants and storage for being available when electricity is scarce. Britain and Poland both have one.

## What a price cap does to storage

We modelled a system based on Britain, using decades of weather data, and set the price cap well below what a lost megawatt-hour is worth to customers. Long-duration storage couldn’t cover all of its costs, and in the worst case it was short by about half. With nothing to make up for the cap, several times as much demand went unserved.

## How well a capacity market makes up for it

Until emissions got very close to zero, a system with a capacity market cost almost the same as one in which prices could rise freely. At the tightest limit the gap grew, and more demand went unserved.

Average energy prices were lower with a capacity market, but consumers paid for capacity on top. The total came out about the same, with steadier prices.

## How much a megawatt of storage counts for

Every capacity market has to decide how much a megawatt of each technology counts for. A gas plant counts for most of its capacity and a short battery for much less, because it runs out. In our model the credit for storage rose with the number of hours it could run. Setting it too low did more damage than setting it too high: less storage was built, energy prices rose and more demand went unserved.

## Georgia turned out differently

In [an earlier paper on Georgia](https://ieeexplore.ieee.org/document/10465256), with Debabrata Chattopadhyay and Claire Nicolas, even low price caps changed little, because hydropower usually kept prices below them. A capacity market there raised what consumers paid, and a market that pays only for energy was reliable enough except in dry years.

## What I would take from this

I would set storage credits by duration and update them as the system changes. Close to zero emissions, I would also consider long-term contracts. Our model builds the system from scratch and leaves out the grid, so I trust the direction of the results more than the exact size of the effects.
