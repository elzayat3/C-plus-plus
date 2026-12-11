
----
## 1-remove reference 


![[Pasted image 20261211222833.png]]



![[Pasted image 20261211222918.png]]


![[Pasted image 20261211223051.png]]

![[Pasted image 20261211223130.png]]


![[Pasted image 20261211223154.png]]

![[Pasted image 20261211223255.png]]


![[Pasted image 20261211223332.png]]


![[Pasted image 20261211223349.png]]

![[Pasted image 20261211223433.png]]

![[Pasted image 20261211223509.png]]


اللي تحت شمال دي 

```c++
constexprt
```


```
```c++
template <typename T>

struct is_ptr

{
	static const bool value=false;
};

template <typename T>

struct is_ptr<T*>

{
	static const bool value=true;
};
```

```c++
template<typename T>
struct is_rvalue
{
    static constexpr bool value=false;
};

template<typename T>
struct is_rvalue<T&&>
{
    static constexpr bool value=true;
};
```

```c++
template<typename T>
struct remove_const
{
    using type=T;
};

template<typename T>
struct remove_const<const T>
{
    using type=T;
};

};
```

![[Pasted image 20261211224248.png]]

```c++
// Primary Template
template<typename T>
struct remove_reference
{
    using type=T;
};

// Partial Specialization for Lvalue Reference
template<typename T>
struct remove_reference<T&>
{
    using type=T;
};

// Partial Specialization for Rvalue Reference
template<typename T>
struct remove_reference<T&&>
{
    using type=T;
};
```


![[Pasted image 20261211224710.png]]

![[Pasted image 20261211225656.png]]

![[Pasted image 20261211225718.png]]

![[Pasted image 20261211232215.png]]


## 2-perfect forward 

![[Pasted image 20261211224850.png]]

دي مشكلة دائما هتخليها LV 

![[Pasted image 20261211232315.png]]

![[Pasted image 20261211232338.png]]


```c++

template<typename T>
constexpr T&& forward(typename remove_reference<T>::type& arg) noexcept
{
    return static_cast<T&&>(arg);
}

template<typename T>
constexpr T&& forward(typename remove_reference<T>::type&& arg) noexcept
{
    static_assert(!std::is_lvalue_reference<T>::value,"Invalid forward");

    return static_cast<T&&>(arg);
}
```

