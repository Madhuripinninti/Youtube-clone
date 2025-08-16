import React from 'react'

export default function Content() {
  return (
    <>
    <div className='col-md-10' style={{height:'850px',background:'grey'}}>
    {/* <div className="search">
        <TextField
          id="outlined-basic"
          variant="outlined"
          fullWidth
          label="Search"
        />
      </div> */}
      <div className='row'>
        <div className='col-md-5' style={{padding:'20px 100px 30px 20px'}}>
      <div><iframe width="730" height="400" src="https://www.youtube.com/embed/La1BdF_sunw?si=eythG-7bvsY7qQgd" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div>
      <div><iframe width="730" height="400" src="https://www.youtube.com/embed/Idf0zh9f3qQ?si=sj7fOf76NV7_kf2n" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div>
      
    </div>
    <div className='col-md-7'style={{padding:'20px 20px 35px 150px'}}>
    <div><iframe width="755" height="400" src="https://www.youtube.com/embed/-yIsQPp31L0?si=Vaoglk5-HdEama3T" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div>
    <div><iframe width="755" height="400" src="https://www.youtube.com/embed/-yIsQPp31L0?si=Vaoglk5-HdEama3T" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div>
    </div>
    </div>
    </div>
    </>
  )
}
