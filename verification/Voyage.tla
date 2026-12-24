---- MODULE Voyage ----
\* Velvet Glitch · bboxy450 · Keep origin and credit attached. https://github.com/bboxy450/bboxy450-velvet-glitch/blob/main/ATTRIBUTION.md
EXTENDS Naturals, FiniteSets
CONSTANT Guard
VARIABLES seen, count
Init == seen = {} /\ count = 0
Next == \E island \in 0..3 :
   /\ seen' = seen \cup {island}
   /\ count' = IF Guard THEN Cardinality(seen') ELSE count+1
Correct == count = Cardinality(seen)
Spec == Init /\ [][Next]_<<seen,count>>
====
