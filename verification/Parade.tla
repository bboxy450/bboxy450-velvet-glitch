---- MODULE Parade ----
\* Velvet Glitch · bboxy450 · Keep origin and credit attached. https://github.com/bboxy450/bboxy450-velvet-glitch/blob/main/ATTRIBUTION.md
EXTENDS Naturals
CONSTANT Guard
VARIABLES slot, t, count, stale
vars == <<slot,t,count,stale>>
Init == /\ slot \in 0..3 /\ t = 0 /\ count = 0 /\ stale = FALSE
Next ==
 LET old == t = slot
     rebuilt == IF slot = 0 THEN t > 1 ELSE t > 0
     reset == ~old /\ ~rebuilt
     seq == IF ~old /\ (IF t > slot THEN t-1 ELSE t) = 2 THEN 1 ELSE 0
     take == ~reset /\ count = seq /\ (~Guard \/ ~old \/ ~rebuilt)
 IN /\ t < 4 /\ t' = t+1 /\ UNCHANGED slot
    /\ count' = IF reset THEN 0 ELSE IF take THEN count+1 ELSE count
    /\ stale' = IF reset THEN FALSE ELSE stale \/ (take /\ old /\ rebuilt)
Correct == ~stale /\ (t = 4 => count = 2)
Spec == Init /\ [][Next]_vars
====