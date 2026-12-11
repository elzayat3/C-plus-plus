
---
## 1-Recap

![[Pasted image 20261208214136.png]]


![[Pasted image 20261208214121.png]]

![[Pasted image 20261208214941.png]]

![[Pasted image 20261211152805.png]]

![[Pasted image 20261211153025.png]]

![[Pasted image 20261211153114.png]]


![[Pasted image 20261211153140.png]]


![[Pasted image 20261211153254.png]]

![[Pasted image 20261211153310.png]]


بعد السطر رقم 14 value هتكون عبارة عن int عادي لما تروح لل function 

![[Pasted image 20261211153358.png]]

ال  cVal هتكون برضوا int لما تروح لل function


![[Pasted image 20261211153541.png]]


كده هتكون const جوه ال function




![[Pasted image 20261211153635.png]]

![[Pasted image 20261211153618.png]]

![[Pasted image 20261211153651.png]]

ده كده هيروح على انه int برضوا عادي جدا 

![[Pasted image 20261211153729.png]]

هو عرف انه ال type هيكون int لكن انت حاطط reference فوق دي هتكون مشكلة لانك باعت 10 كانك بتحط RV في REF 

![[Pasted image 20261211153855.png]]



![[Pasted image 20261211153948.png]]

هيعدي ازاي ؟

![[Pasted image 20261211154126.png]]


![[Pasted image 20261211154144.png]]


![[Pasted image 20261211154437.png]]

كده انا بجبره يكون int& 


![[Pasted image 20261211154547.png]]

في حالة زي دي لو عملت int& تحت او int هيكون نفس الحاجة بالظبط 

![[Pasted image 20261211154809.png]]

![[Pasted image 20261211154925.png]]

![[Pasted image 20261211154936.png]]

ليه اشمعنا في ال case دي بس ؟

![[Pasted image 20261211155101.png]]


لانه بيشاور على حته const مش عايز يخليك تغيرها في ال function التانيه 

![[Pasted image 20261211155453.png]]


![[Pasted image 20261211155604.png]]


ده لو هيا فوق T&


![[Pasted image 20261211171654.png]]

ده لو هيا فوق && 

![[Pasted image 20261211171822.png]]

ازاي اخلي الcompiler يقلي مش هينفع تستقبل اكتر من 10 

![[Pasted image 20261211172136.png]]

## 2-Template Features

![[Pasted image 20261211191254.png]]

![[Pasted image 20261211191322.png]]


![[Pasted image 20261211191756.png]]


![[Pasted image 20261211191446.png]]

![[Pasted image 20261211191503.png]]


عادي يكون types مختلفه 

![[Pasted image 20261211191632.png]]

![[Pasted image 20261211191910.png]]

هنعمل هنا move or copy 

![[Pasted image 20261211191944.png]]

![[Pasted image 20261211192004.png]]

هيعمل من غير move هيعمل copy عادي 

بس مش هيطلع error طيب لو عايز اعمل move ؟

![[Pasted image 20261211192157.png]]

الفكرة هنا عايز اكتب ctor واحد بس يشغل الاتنين ال template هيكون مفيد هنا جدا 

![[Pasted image 20261211192302.png]]

كده هعمل اربعه 

![[Pasted image 20261211192336.png]]

![[Pasted image 20261211192415.png]]

عايز اعمل كل الاحتمالات دي 

عايز اخلي ال compiler هو اللي هيكتب الكود 


![[Pasted image 20261211192631.png]]


![[Pasted image 20261211192849.png]]


![[Pasted image 20261211193443.png]]

![[Pasted image 20261211193451.png]]


![[Pasted image 20261211193509.png]]

![[Pasted image 20261211193618.png]]

![[Pasted image 20261211193750.png]]

![[Pasted image 20261211194023.png]]

![[Pasted image 20261211194127.png]]

![[Pasted image 20261211194141.png]]

كده اجبرك انه لازم تبعت LV وده غلط 


![[Pasted image 20261211194212.png]]

دي هتشتغل عادي وقتها 

![[Pasted image 20261211194240.png]]

كده هيقبل ال  LV & RV 

![[Pasted image 20261211194357.png]]

![[Pasted image 20261211194422.png]]

![[Pasted image 20261211194454.png]]

المشكلة هنا لما ابعت اي حاجة سواء LV or RV هو هيحولها ل مLV جوه ودي مشكلة بالنسبة لينا 

![[Pasted image 20261211194838.png]]

ال std::forward هتحل المشكلة 


## 3-std::move

![[Pasted image 20261211195041.png]]

![[Pasted image 20261211195219.png]]

![[Pasted image 20261211195239.png]]


![[Pasted image 20261211195348.png]]

![[Pasted image 20261211195337.png]]


![[Pasted image 20261211195424.png]]


![[Pasted image 20261211212610.png]]


انا عايز اعمل remove لل reference على طول هعملها ازاي ؟

![[Pasted image 20261211213002.png]]

![[Pasted image 20261211213107.png]]

كده احنا معلمناش اي حاجة 

![[Pasted image 20261211213310.png]]


برضوا انا هنا كاني معملتش اي حاجة 

![[Pasted image 20261211213415.png]]

ده اسمه Partial specialization

![[Pasted image 20261211213459.png]]

ده كده full specialization 


![[Pasted image 20261211213716.png]]

![[Pasted image 20261211213759.png]]

![[Pasted image 20261211213847.png]]

![[Pasted image 20261211213923.png]]

فالنتيجة النهائية `int` من غير الـ Reference.

وسميناه **Partial** لأنك حددت جزءًا من شكل النوع (إنه Reference)، لكنك سبت نوع البيانات نفسه مفتوحًا.

![[Pasted image 20261211214008.png]]

![[Pasted image 20261211214020.png]]

![[Pasted image 20261211214044.png]]

