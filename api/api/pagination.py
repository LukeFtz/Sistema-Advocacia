class PaginationClass:
    def __init__(self,prev,next,current,range):
        self.prev=prev
        self.next=next
        self.current=current
        self.range=range

    @property
    def getDict(self):
        data={'prev':self.prev,'next':self.next,'current':self.current,'range':self.range}
        return data